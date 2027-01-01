import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { Cabinet, Wine } from "../models";
import { sharedStyles, touchStyles, dialogClose } from "../styles";
import { BottleSizesConfig, NO_BOTTLE_SIZES } from "../utils/bottle-sizes";
import { hasRules } from "../utils/placement-rules";
import { MAX_PLAN_BOTTLES, PlanEntry, describePlaces, isAt, isFree, planPlaces, resolvePlan } from "../utils/plan";
import { t } from "../i18n";

// The AI plan for the unassigned bottles: proposed, ticked by the user, then
// applied in one go, with a way back while the window is open.
@customElement("placement-plan-dialog")
export class PlacementPlanDialog extends LitElement {
  @property({ type: Boolean }) open = false;
  @property({ attribute: false }) hass: any;
  @property({ attribute: false }) wines: Wine[] = [];
  @property({ attribute: false }) cabinets: Cabinet[] = [];
  @property({ attribute: false }) bottleSizes: BottleSizesConfig = NO_BOTTLE_SIZES;

  @state() private _step: "loading" | "plan" | "done" | "undone" = "loading";
  @state() private _entries: PlanEntry[] = [];
  @state() private _off: Set<string> = new Set();
  @state() private _total = 0;
  @state() private _busy = false;
  @state() private _error = "";
  @state() private _skipped = 0;
  @state() private _notPutBack = 0;
  @state() private _applied: PlanEntry[] = [];
  // An answer that comes back after the window was closed, or opened again, is
  // dropped.
  private _request = 0;

  static styles = [
    sharedStyles,
    css`
      .plan-note {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        margin-bottom: 10px;
      }

      .plan-row {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 10px 0;
        border-top: 1px solid var(--wc-border);
        cursor: pointer;
      }

      .plan-row input {
        margin-top: 3px;
        flex-shrink: 0;
      }

      .plan-row > div {
        min-width: 0;
      }

      .plan-name {
        font-weight: 600;
        font-size: 0.9em;
      }

      .plan-where {
        font-size: 0.85em;
      }

      .plan-why {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
      }

      .plan-error {
        color: #c62828;
        font-size: 0.85em;
        margin: 8px 0;
      }
    `,
    touchStyles,
  ];

  private _t(key: string, params?: Record<string, string | number>): string {
    return t(key, this.hass?.language, params);
  }

  updated(changed: Map<string, unknown>) {
    if (!changed.has("open")) return;
    if (this.open) this._load();
    else this._request++;
  }

  private async _load() {
    const request = ++this._request;
    this._step = "loading";
    this._entries = [];
    this._applied = [];
    this._off = new Set();
    this._error = "";
    this._skipped = 0;
    this._notPutBack = 0;
    const racks = new Set(this.cabinets.map((c) => c.id));
    const unassigned = this.wines.filter((w) => !w.cabinet_id || !racks.has(w.cabinet_id));
    const bottles = unassigned.slice(0, MAX_PLAN_BOTTLES);
    this._total = unassigned.length;
    const language = this.hass?.language;
    const places = planPlaces(this.cabinets, this.wines, language);
    let answer = {};
    try {
      if (bottles.length && places.length) {
        const result = await this.hass.callWS({
          type: "wine_cellar/plan_placement",
          wine_ids: bottles.map((w) => w.id),
          places: describePlaces(places, this.wines),
        });
        if (request !== this._request) return;
        if (result?.error) throw new Error(result.error);
        answer = result?.placements || {};
      }
      // The cellar may have changed while the AI was thinking: the slots are
      // worked out on what it holds now.
      const waiting = bottles.filter((b) => this.wines.some((w) => w.id === b.id && !racks.has(w.cabinet_id)));
      this._entries = resolvePlan(waiting, answer, places, this.wines, this.cabinets, language, this.bottleSizes);
    } catch (err: any) {
      if (request !== this._request) return;
      this._error = this._t("ui.plan.failed", { detail: err?.message || String(err) });
    }
    this._step = "plan";
  }

  private get _chosen(): PlanEntry[] {
    return this._entries.filter((e) => e.placement && !this._off.has(e.wine.id));
  }

  private _toggle(id: string) {
    const off = new Set(this._off);
    if (!off.delete(id)) off.add(id);
    this._off = off;
  }

  private _move(wineId: string, p: Partial<Wine>) {
    return this.hass.callWS({
      type: "wine_cellar/move_wine",
      wine_id: wineId,
      cabinet_id: p.cabinet_id || "",
      zone: p.zone || "",
      depth: p.depth || 0,
      ...(p.row != null ? { row: p.row } : {}),
      ...(p.col != null ? { col: p.col } : {}),
    });
  }

  private async _apply() {
    this._busy = true;
    this._error = "";
    const applied: PlanEntry[] = [];
    let skipped = 0;
    try {
      for (const entry of this._chosen) {
        // Taken, or the bottle placed or removed, since the plan was made:
        // leave it, rather than put it somewhere the user has not seen.
        const now = this.wines.find((w) => w.id === entry.wine.id);
        if (!now || now.cabinet_id !== entry.wine.cabinet_id || !isFree(entry.placement!, this.wines)) {
          skipped++;
          continue;
        }
        await this._move(entry.wine.id, entry.placement!);
        applied.push(entry);
      }
    } catch (err: any) {
      this._error = this._t("ui.plan.applyFailed", { detail: err?.message || String(err) });
    }
    this._applied = applied;
    this._skipped = skipped;
    this._step = "done";
    this._busy = false;
    this.dispatchEvent(new CustomEvent("moves-applied", { bubbles: true, composed: true }));
  }

  private async _undo() {
    this._busy = true;
    this._error = "";
    const left = [...this._applied];
    let moved = 0;
    let back = 0;
    try {
      while (left.length) {
        const entry = left[0];
        // Moved or opened since: no longer ours to touch. (Still unassigned
        // means that the card has not reloaded yet.)
        const now = this.wines.find((w) => w.id === entry.wine.id);
        if (now && (!this.cabinets.some((c) => c.id === now.cabinet_id) || isAt(now, entry.placement!))) {
          await this._move(entry.wine.id, {});
          back++;
        } else moved++;
        left.shift();
      }
      this._notPutBack = moved;
      this._total = back;
      this._step = "undone";
    } catch (err: any) {
      this._error = this._t("ui.plan.applyFailed", { detail: err?.message || String(err) });
    }
    this._applied = left;
    this._busy = false;
    this.dispatchEvent(new CustomEvent("moves-applied", { bubbles: true, composed: true }));
  }

  private _close() {
    if (!this._busy) this.dispatchEvent(new CustomEvent("close"));
  }

  private _renderEntry(e: PlanEntry) {
    return html`
      <label class="plan-row">
        <input
          type="checkbox"
          .checked=${!!e.placement && !this._off.has(e.wine.id)}
          ?disabled=${!e.placement || this._busy}
          @change=${() => this._toggle(e.wine.id)}
        />
        <div>
          <div class="plan-name">${e.wine.name}${e.wine.vintage ? ` ${e.wine.vintage}` : ""}</div>
          ${e.placement
            ? html`
                <div class="plan-where">→ ${e.label}</div>
                <div class="plan-why">${e.byCard ? this._t("ui.plan.byCard", { reason: e.reason }) : e.reason}</div>
              `
            : html`<div class="plan-why">${this._t("ui.plan.noPlace")}</div>`}
        </div>
      </label>
    `;
  }

  private _renderBody() {
    if (this._step === "loading") {
      return html`<div class="plan-note"><span class="loading-spinner"></span> ${this._t("ui.plan.thinking")}</div>`;
    }
    if (this._step === "done") {
      return html`
        <div>${this._t("ui.plan.done", { n: this._applied.length })}</div>
        ${this._skipped ? html`<div>${this._t("ui.plan.skipped", { n: this._skipped })}</div>` : nothing}
        ${this._applied.length ? html`<div class="plan-note" style="margin-top:10px">${this._t("ui.plan.undoHint")}</div>` : nothing}
      `;
    }
    if (this._step === "undone") {
      return html`
        <div>${this._t("ui.plan.undone", { n: this._total })}</div>
        ${this._notPutBack ? html`<div>${this._t("ui.plan.undoPartial", { n: this._notPutBack })}</div>` : nothing}
      `;
    }
    if (this._error) return nothing;
    const ruled = this.cabinets.some(
      (c) => hasRules(c.placement_rules) || (c.storage_rows || []).some((sr) => hasRules(sr.placement_rules))
    );
    return html`
      <div class="plan-note">
        ${this._t("ui.plan.intro")}
        ${ruled ? nothing : this._t("ui.plan.noRules")}
        ${this._total > MAX_PLAN_BOTTLES
          ? this._t("ui.plan.limited", { n: MAX_PLAN_BOTTLES, total: this._total })
          : nothing}
      </div>
      ${this._entries.map((e) => this._renderEntry(e))}
    `;
  }

  render() {
    if (!this.open) return nothing;
    const n = this._chosen.length;
    return html`
      <div class="dialog-overlay">
        <div class="dialog" style="max-width:620px">
          ${dialogClose(() => this._close(), this._t("ui.common.close"))}
          <div class="dialog-header">${this._t("ui.plan.header")}</div>
          <div class="dialog-body">
            ${this._renderBody()}
            ${this._error ? html`<div class="plan-error">${this._error}</div>` : nothing}
          </div>
          <div class="dialog-footer">
            <button class="btn btn-outline" ?disabled=${this._busy} @click=${this._close}>${this._t("ui.common.close")}</button>
            ${this._step === "plan" && this._entries.length
              ? html`<button class="btn btn-primary" ?disabled=${!n || this._busy} @click=${this._apply}>
                  ${this._busy ? this._t("ui.plan.applying") : this._t("ui.plan.apply", { n })}
                </button>`
              : nothing}
            ${this._step === "done" && this._applied.length
              ? html`<button class="btn btn-primary" ?disabled=${this._busy} @click=${this._undo}>${this._t("ui.plan.undo")}</button>`
              : nothing}
          </div>
        </div>
      </div>
    `;
  }
}
