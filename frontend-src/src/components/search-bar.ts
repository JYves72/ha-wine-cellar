import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { sharedStyles, touchStyles, typeChipStyles } from "../styles";
import { typeChipStyle } from "../models";
import { FOOD_ICONS, isFoodCategoryId } from "../utils/foodCategories";
import { t } from "../i18n";

@customElement("wine-search-bar")
export class WineSearchBar extends LitElement {
  @property({ attribute: false }) hass: any;
  @property({ type: String }) value = "";
  @property({ type: String }) filter = "all";
  // "" (any) or one of DRINK_FILTERS (utils/search.ts).
  @property({ type: String }) drinkFilter = "";
  // "" (any) or a food category id (utils/foodCategories.ts).
  @property({ type: String }) foodFilter = "";
  // Bottles each chip would show, given the other filters. Null hides them.
  @property({ attribute: false }) typeCounts: Record<string, number> | null = null;
  @property({ attribute: false }) drinkCounts: Record<string, number> | null = null;
  @property({ attribute: false }) foodCounts: Record<string, number> | null = null;
  @property({ type: Boolean }) enableWhisky = false;
  @property({ type: Boolean }) enableCider = false;

  static styles = [
    sharedStyles,
    typeChipStyles,
    css`
      :host {
        display: block;
      }

      /* The chips and the field used to share one non-wrapping row. Six chips
         that refuse to break left the input 46px wide on a phone, of which two
         were usable for text. The field keeps a floor and the chips drop to
         their own line rather than crushing it. */
      .search-container {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 0 16px 8px;
        align-items: center;
      }

      .search-input-wrapper {
        flex: 1 1 220px;
        min-width: 0;
        position: relative;
      }

      .search-icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--wc-text-secondary);
        font-size: 0.9em;
        pointer-events: none;
      }

      input {
        width: 100%;
        padding: 8px 38px 8px 32px;
        border: 1px solid var(--wc-border);
        border-radius: 20px;
        font-size: 0.9em;
        background: var(--wc-field-bg);
        box-shadow: var(--wc-sheen);
        color: var(--wc-text);
        box-sizing: border-box;
        transition: border-color 0.2s, box-shadow 0.2s;
      }

      input:focus {
        border-color: var(--wc-primary-text);
        box-shadow: 0 0 0 3px rgba(154, 74, 84, 0.2);
        outline: none;
      }

      /* Safari zooms the whole page when a focused field computes under 16px,
         which is the other half of "the search box is unusable on my phone".
         Touch pointers only, so the desktop field keeps its size. */
      @media (pointer: coarse) {
        input {
          font-size: 16px;
        }
      }

      /* One clear button, ours: WebKit's own only appears on some platforms
         and would sit on top of this one where it does. */
      input::-webkit-search-cancel-button,
      input::-webkit-search-decoration {
        -webkit-appearance: none;
        appearance: none;
      }

      /* 30px rather than the icon's visual size: this is a thumb target on the
         device where the field was unusable in the first place. */
      .search-clear {
        position: absolute;
        right: 5px;
        top: 50%;
        transform: translateY(-50%);
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--wc-text-secondary);
        font-size: 0.8em;
        line-height: 1;
        cursor: pointer;
        padding: 0;
      }

      .search-clear:hover {
        background: rgba(114, 47, 55, 0.12);
        color: var(--wc-text);
      }

      .filter-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      /* The drinking-status chips share the type chips' row and look, with
         a little extra room before the first one to set them apart. */
      .drink-chip.first {
        margin-left: 8px;
      }

      .chip-count {
        opacity: 0.7;
        font-variant-numeric: tabular-nums;
      }

      .food-select {
        max-width: 100%;
        min-width: 0;
        font-family: inherit;
        text-overflow: ellipsis;
      }

      .drink-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--chip-color);
      }

      .type-chip.active .drink-dot {
        background: #fff;
      }

      /* Touch: room for the 44px clear button inside the field. */
      @media (pointer: coarse) {
        input {
          padding-right: 52px;
        }
        .search-clear {
          right: 0;
        }
      }
    `,
    touchStyles,
  ];

  // Shorthand for t(key, this.hass?.language, params) — see wine-cellar-card.ts.
  private _t(key: string, params?: Record<string, string | number>): string {
    return t(key, this.hass?.language, params);
  }

  // Every change sends the whole set of filters, with what changed in `detail`.
  private _emit(detail: Record<string, string>) {
    const input = this.shadowRoot?.querySelector("input") as HTMLInputElement;
    this.dispatchEvent(
      new CustomEvent("search-change", {
        detail: { query: input?.value || "", filter: this.filter, drinkFilter: this.drinkFilter, foodFilter: this.foodFilter, ...detail },
        bubbles: true,
        composed: true,
      })
    );
  }

  private _onInput(e: InputEvent) {
    this._emit({ query: (e.target as HTMLInputElement).value });
  }

  // Emptying the field by hand is fiddly on a phone even once it is wide
  // enough to see. One tap, and the caret stays where the user can keep typing.
  private _clear() {
    this._emit({ query: "" });
    const input = this.shadowRoot?.querySelector("input") as HTMLInputElement;
    if (input) {
      input.value = "";
      input.focus();
    }
  }

  private _onFilterChange(filter: string) {
    this.filter = filter;
    this._emit({ filter });
  }

  // A second filter, independent of the type: tap again to clear.
  private _onDrinkFilterChange(code: string) {
    this.drinkFilter = this.drinkFilter === code ? "" : code;
    this._emit({ drinkFilter: this.drinkFilter });
  }

  // A list rather than chips: a cellar easily pairs with fifteen foods.
  private _renderFoodFilter() {
    const counts = this.foodCounts;
    if (!counts) return nothing;
    // The chosen food stays listed after its last bottle has gone.
    const ids = [...new Set([...Object.keys(counts), ...(this.foodFilter ? [this.foodFilter] : [])])];
    if (!ids.length) return nothing;
    const label = (id: string) => (isFoodCategoryId(id) ? this._t(`foodCategory.${id}`) : id);
    return html`
      <select
        class="type-chip food-select ${this.foodFilter ? "active" : ""}"
        aria-label=${this._t("ui.inventory.pairsWith")}
        @change=${(e: Event) => this._emit({ foodFilter: (e.target as HTMLSelectElement).value })}
      >
        <option value="" ?selected=${!this.foodFilter}>🍽️ ${this._t("ui.inventory.pairsWith")}</option>
        ${ids
          .sort((a, b) => label(a).localeCompare(label(b)))
          .map((id) => html`<option value=${id} ?selected=${this.foodFilter === id}>
            ${FOOD_ICONS[id] ?? "🍽️"} ${label(id)} (${counts[id] ?? 0})
          </option>`)}
      </select>
    `;
  }

  private _count(counts: Record<string, number> | null, id: string) {
    return counts ? html`<span class="chip-count">${counts[id] ?? 0}</span>` : nothing;
  }

  render() {
    const filters = [
      { id: "all", label: this._t("ui.inventory.preset.allLabel") },
      { id: "red", label: this._t("wineType.red") },
      { id: "white", label: this._t("wineType.white") },
      { id: "rosé", label: this._t("wineType.rosé") },
      { id: "sparkling", label: this._t("wineType.sparkling") },
      { id: "dessert", label: this._t("wineType.dessert") },
      ...(this.enableWhisky ? [
        { id: "whisky", label: this._t("wineType.whisky") },
        { id: "spirit", label: this._t("wineType.spirit") },
      ] : []),
      ...(this.enableCider ? [{ id: "cider", label: this._t("wineType.cider") }] : []),
    ];

    return html`
      <div class="search-container">
        <div class="search-input-wrapper">
          <span class="search-icon">🔍</span>
          <input
            type="search"
            placeholder="${this._t('ui.inventory.searchPlaceholder')}"
            enterkeyhint="search"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            .value=${this.value}
            @input=${this._onInput}
          />
          ${this.value
            ? html`
                <button class="search-clear" title="${this._t('ui.common.clearSearch')}" aria-label="${this._t('ui.common.clearSearch')}" @click=${this._clear}>
                  ✕
                </button>
              `
            : nothing}
        </div>
        <div class="filter-chips">
          ${filters.map(
            (f) => html`
              <button
                class="type-chip ${f.id === "all" ? "all" : ""} ${this.filter === f.id ? "active" : ""}"
                style=${typeChipStyle(f.id)}
                @click=${() => this._onFilterChange(f.id)}
              >
                ${f.label}${this._count(this.typeCounts, f.id)}
              </button>
            `
          )}
          ${[
            { id: "D", key: "drinkNow", color: "#2e7d32" },
            { id: "H", key: "hold", color: "#1565c0" },
            { id: "P", key: "pastPeak", color: "#c62828" },
            { id: "year", key: "thisYear", color: "#e65100" },
            { id: "peak", key: "atPeak", color: "#1b5e20" },
          ].map(
            (f, i) => html`
              <button
                class="type-chip drink-chip ${i === 0 ? "first" : ""} ${this.drinkFilter === f.id ? "active" : ""}"
                style="--chip-color:${f.color};--chip-tint:${f.color}22;--chip-glow:${f.color}66;--chip-ink:#fff"
                @click=${() => this._onDrinkFilterChange(f.id)}
              >
                <span class="drink-dot"></span>${this._t(`ui.disposition.${f.key}`)}${this._count(this.drinkCounts, f.id)}
              </button>
            `
          )}
          ${this._renderFoodFilter()}
        </div>
      </div>
    `;
  }
}
