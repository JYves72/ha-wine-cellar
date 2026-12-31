import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { sharedStyles, touchStyles } from "../styles";
import { t } from "../i18n";
import {
  BottleSize,
  BottleSizesConfig,
  MAX_SIZE_ML,
  MIN_SIZE_ML,
  NO_BOTTLE_SIZES,
  STANDARD_SIZE,
  VOLUME_UNITS,
  countryUnit,
  formatVolume,
  mlToUnit,
  sizeLabel,
  sizeName,
  unitLabel,
  unitToMl,
} from "../utils/bottle-sizes";

// The "bottle sizes" part of the settings dialog: the option itself, the unit,
// and which sizes are offered under which name and volume. It only reports
// changes ("set-bottle-sizes", with the settings to store); the card saves.
@customElement("bottle-sizes-editor")
export class BottleSizesEditor extends LitElement {
  @property({ attribute: false }) hass: any;
  @property({ attribute: false }) config: BottleSizesConfig = NO_BOTTLE_SIZES;

  // Id of the size whose form is open, "new" for the one being added.
  @state() private _editing = "";
  @state() private _name = "";
  @state() private _quantity = "";
  @state() private _error = "";

  static styles = [
    sharedStyles,
    css`
      .row {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 0;
        font-size: 0.85em;
        color: var(--wc-text);
      }
      label.check {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1 1 auto;
        min-width: 0;
        cursor: pointer;
      }
      .sizes {
        padding: 0 0 6px 4px;
      }
      .sizes .row {
        padding: 3px 0;
      }
      .volume {
        color: var(--wc-text-secondary);
      }
      .group-label {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        margin: 4px 0;
      }
      .icon-btn {
        border: none;
        background: transparent;
        cursor: pointer;
        padding: 4px 6px;
        font-size: 1em;
        line-height: 1;
        flex-shrink: 0;
      }
      select,
      input[type="text"],
      input[type="number"] {
        padding: 5px 8px;
        border-radius: 8px;
        border: 1px solid var(--wc-border);
        background: var(--wc-field-bg);
        color: var(--wc-text);
        font: inherit;
        min-width: 0;
        box-sizing: border-box;
      }
      .form {
        display: grid;
        grid-template-columns: 1fr 7em;
        gap: 6px 8px;
        padding: 6px 0 10px;
        font-size: 0.85em;
        color: var(--wc-text);
      }
      .form label {
        display: flex;
        flex-direction: column;
        gap: 3px;
        font-size: 0.9em;
        color: var(--wc-text-secondary);
      }
      .form .actions {
        grid-column: 1 / -1;
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
      .error {
        grid-column: 1 / -1;
        color: #ef5350;
      }
      .small {
        padding: 5px 12px;
        font-size: 0.95em;
      }
    `,
    touchStyles,
  ];

  private _t(key: string, params?: Record<string, string | number>): string {
    return t(`ui.bottleSizes.${key}`, this.hass?.language, params);
  }

  private _emit(updates: Record<string, unknown>) {
    this.dispatchEvent(new CustomEvent("set-bottle-sizes", { detail: { updates }, bubbles: true, composed: true }));
  }

  private _saveSizes(sizes: BottleSize[]) {
    this._emit({ bottle_sizes: sizes.map(({ id, name, ml, enabled }) => ({ id, name, ml, enabled })) });
  }

  private _open(size?: BottleSize) {
    this._editing = size ? size.id : "new";
    this._name = size ? sizeName(size, this.hass?.language) : "";
    this._quantity = size ? String(mlToUnit(size.ml, this.config.unit)) : "";
    this._error = "";
  }

  private _submit() {
    const { sizes, unit } = this.config;
    const old = sizes.find((s) => s.id === this._editing);
    let name = this._name.trim();
    let ml = unitToMl(Number(this._quantity.replace(",", ".")), unit);
    // Showing 187 ml as 18.7 cl or 6.3 fl oz rounds it: an untouched number
    // keeps the exact volume.
    if (old && this._quantity === String(mlToUnit(old.ml, unit))) ml = old.ml;
    if ((!name && !old?.builtin) || !(ml >= MIN_SIZE_ML && ml <= MAX_SIZE_ML)) {
      const lang = this.hass?.language;
      this._error = this._t("invalid", {
        min: formatVolume(MIN_SIZE_ML, unit, lang),
        max: formatVolume(MAX_SIZE_ML, unit, lang),
      });
      return;
    }
    // A built-in left under its usual name keeps following the language.
    if (old?.builtin && name === t(`bottleSize.${old.id}`, this.hass?.language)) name = "";
    this._saveSizes(
      old
        ? sizes.map((s) => (s === old ? { ...s, name, ml } : s))
        : [...sizes, { id: `custom-${Date.now().toString(36)}`, name, ml, enabled: true }]
    );
    this._editing = "";
  }

  private _renderForm(size?: BottleSize) {
    return html`
      <div class="form">
        <label>
          ${this._t("nameLabel")}
          <input
            type="text"
            maxlength="40"
            .value=${this._name}
            @input=${(e: Event) => (this._name = (e.target as HTMLInputElement).value)}
          />
        </label>
        <label>
          ${this._t("quantityLabel", { unit: unitLabel(this.config.unit) })}
          <input
            type="number"
            min="0"
            step="any"
            .value=${this._quantity}
            ?disabled=${size?.id === STANDARD_SIZE}
            @input=${(e: Event) => (this._quantity = (e.target as HTMLInputElement).value)}
          />
        </label>
        ${this._error ? html`<div class="error">${this._error}</div>` : nothing}
        <div class="actions">
          <button class="btn btn-outline small" @click=${() => (this._editing = "")}>
            ${t("ui.common.cancel", this.hass?.language)}
          </button>
          <button class="btn btn-primary small" @click=${this._submit}>${this._t("save")}</button>
        </div>
      </div>
    `;
  }

  private _renderSize(size: BottleSize) {
    const lang = this.hass?.language;
    if (this._editing === size.id) return this._renderForm(size);
    return html`
      <div class="row">
        <label class="check">
          <input
            type="checkbox"
            .checked=${size.enabled}
            ?disabled=${size.id === STANDARD_SIZE}
            @change=${(e: Event) => {
              const enabled = (e.target as HTMLInputElement).checked;
              this._saveSizes(this.config.sizes.map((s) => (s === size ? { ...s, enabled } : s)));
            }}
          />
          <span>${sizeName(size, lang)} <span class="volume">${formatVolume(size.ml, this.config.unit, lang)}</span></span>
        </label>
        <button
          class="icon-btn"
          title=${this._t("edit")}
          aria-label="${this._t("edit")}: ${sizeLabel(size, this.config, lang)}"
          @click=${() => this._open(size)}
        >✏️</button>
        ${size.builtin
          ? nothing
          : html`<button
              class="icon-btn"
              title=${this._t("remove")}
              aria-label="${this._t("remove")}: ${sizeLabel(size, this.config, lang)}"
              @click=${() => this._saveSizes(this.config.sizes.filter((s) => s !== size))}
            >🗑️</button>`}
      </div>
    `;
  }

  render() {
    const { enabled, sizes, unitSetting } = this.config;
    return html`
      <div class="row">
        <label class="check">
          <input
            type="checkbox"
            .checked=${enabled}
            @change=${(e: Event) => this._emit({ bottle_sizes_enabled: (e.target as HTMLInputElement).checked })}
          />
          ${this._t("enable")}
        </label>
      </div>
      ${enabled
        ? html`
            <div class="sizes">
              <div class="row">
                <span style="flex:1 1 auto">${this._t("unitLabel")}</span>
                <select @change=${(e: Event) => this._emit({ volume_unit: (e.target as HTMLSelectElement).value })}>
                  <option value="" ?selected=${!unitSetting}>
                    ${this._t("unitAuto", { unit: unitLabel(countryUnit(this.hass)) })}
                  </option>
                  ${VOLUME_UNITS.map(
                    (u) => html`<option value=${u} ?selected=${u === unitSetting}>${unitLabel(u)}</option>`
                  )}
                </select>
              </div>
              <div class="group-label">${this._t("listLabel")}</div>
              ${sizes.map((s) => this._renderSize(s))}
              ${this._editing === "new"
                ? this._renderForm()
                : html`<div class="row">
                    <button class="btn btn-outline small" @click=${() => this._open()}>+ ${this._t("add")}</button>
                  </div>`}
            </div>
          `
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "bottle-sizes-editor": BottleSizesEditor;
  }
}
