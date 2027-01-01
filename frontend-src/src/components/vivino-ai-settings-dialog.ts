import { LitElement, html, css, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { WineType, getSelectableWineTypes } from "../models";
import { sharedStyles, touchStyles, dialogClose } from "../styles";
import { t } from "../i18n";
import { BottleSizesConfig, NO_BOTTLE_SIZES } from "../utils/bottle-sizes";
import "./bottle-sizes-editor";

@customElement("vivino-ai-settings-dialog")
export class VivinoAiSettingsDialog extends LitElement {
  @property({ attribute: false }) hass: any;
  @property({ type: Boolean }) open = false;
  @property({ type: Boolean }) aiFallbackAlways = false;
  @property({ type: Boolean }) vivinoKeepPhoto = false;
  @property({ type: Boolean }) enableWhisky = false;
  @property({ type: Boolean }) enableCider = false;
  @property({ type: Boolean }) showVivinoAwards = false;
  @property({ type: Boolean }) showVintage = false;
  @property({ type: Boolean }) quickAdd = false;
  @property({ attribute: false }) bottleSizes: BottleSizesConfig = NO_BOTTLE_SIZES;
  @property({ type: String }) defaultWineType: WineType = "red";
  @property({ type: String }) dispositionDisplay: "letter" | "label" | "dot" | "off" = "letter";
  // The stored choices: "" follows Home Assistant.
  @property({ type: String }) metadataLanguage = "";
  @property({ type: String }) haLanguage = "en";
  @property({ attribute: false }) supportedLanguages: string[] = ["en", "fr", "de"];
  @property({ type: String }) metadataCurrency = "";
  @property({ type: String }) haCurrency = "EUR";
  @property({ attribute: false }) supportedCurrencies: string[] = ["USD", "EUR", "GBP", "CHF"];
  @property({ type: String }) cardBackground: string | null = null;

  static styles = [
    sharedStyles,
    css`
      .settings-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 0;
        border-bottom: 1px solid var(--wc-border);
        font-size: 0.85em;
      }

      /* A long title: the choices go on the line below it. */
      .settings-row.stacked {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
      .settings-row.stacked .settings-label {
        align-self: stretch;
      }
      .settings-row.stacked .pill-group {
        flex-wrap: wrap;
      }
      /* A little tighter, so the four choices fit on one line. */
      .settings-row.stacked .pill {
        padding-left: 8px;
        padding-right: 8px;
      }

      .settings-row:last-of-type {
        border-bottom: none;
      }

      /* The label keeps at least a few words' width: a select with a long
         option ("Follow Home Assistant (EUR — euro)") otherwise grows to fit
         it on a phone and squeezes the label into one letter per line. */
      .settings-label {
        color: var(--wc-text);
        flex: 1 1 auto;
        min-width: 7em;
      }

      .pill-group {
        display: flex;
        gap: 4px;
      }

      .pill {
        padding: 3px 10px;
        border-radius: 12px;
        border: 1px solid var(--wc-border);
        cursor: pointer;
        background: transparent;
        color: var(--wc-text-secondary);
        font-size: 0.9em;
      }

      /* Same selected look as the tabs and type chips. */
      .pill.active {
        background: var(--wc-primary-grad);
        color: #fff;
        border-color: transparent;
      }

      .bg-thumb {
        width: 44px;
        height: 30px;
        border-radius: 6px;
        border: 1px solid var(--wc-border);
        background: var(--wc-field-bg) center / cover no-repeat;
        flex-shrink: 0;
      }

      .settings-select {
        flex: 0 1 auto;
        min-width: 0;
        max-width: 60%;
        text-overflow: ellipsis;
        padding: 3px 8px;
        border-radius: 8px;
        border: 1px solid var(--wc-border);
        background: var(--wc-field-bg);
        color: var(--wc-text);
        font-size: 0.9em;
      }

      .fallback-label {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        color: var(--wc-text);
      }

      .info-section {
        margin-top: 16px;
        padding-top: 16px;
        border-top: 1px solid var(--wc-border);
      }

      .info-title {
        margin: 0 0 12px;
        font-size: 0.95em;
        color: var(--wc-text);
      }

      .info-block {
        margin-bottom: 16px;
      }

      .info-block-title {
        font-weight: 600;
        font-size: 0.85em;
        color: var(--wc-text);
        margin-bottom: 6px;
      }

      .info-block ul {
        margin: 0;
        padding-left: 20px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        line-height: 1.7;
      }

      .info-note {
        margin: 0;
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        font-style: italic;
      }

      @media (pointer: coarse) {
        .fallback-label {
          min-height: 44px;
        }
      }
    `,
    touchStyles,
  ];

  // Shorthand for t(key, this.hass?.language, params) — see wine-cellar-card.ts.
  private _t(key: string, params?: Record<string, string | number>): string {
    return t(key, this.hass?.language, params);
  }

  private _close() {
    this.dispatchEvent(new CustomEvent("close"));
  }

  private _setFallback(value: boolean) {
    this.dispatchEvent(new CustomEvent("set-ai-fallback-always", { detail: { value } }));
  }

  private _setKeepPhoto(value: boolean) {
    this.dispatchEvent(new CustomEvent("set-vivino-keep-photo", { detail: { value } }));
  }

  private _setEnableWhisky(value: boolean) {
    this.dispatchEvent(new CustomEvent("set-enable-whisky", { detail: { value } }));
  }

  private _setEnableCider(value: boolean) {
    this.dispatchEvent(new CustomEvent("set-enable-cider", { detail: { value } }));
  }

  private _setDefaultWineType(value: WineType) {
    this.dispatchEvent(new CustomEvent("set-default-wine-type", { detail: { value } }));
  }

  private _setDispositionDisplay(value: "letter" | "label" | "dot" | "off") {
    this.dispatchEvent(new CustomEvent("set-disposition-display", { detail: { value } }));
  }

  private _setLanguage(lang: string) {
    this.dispatchEvent(new CustomEvent("set-metadata-language", { detail: { value: lang } }));
  }

  // Hands the picked file over as a data URL; the card resizes and uploads it.
  private _onBackgroundPicked(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.dispatchEvent(new CustomEvent("set-card-background", { detail: { value: reader.result as string } }));
    };
    reader.readAsDataURL(file);
  }

  private _setCurrency(currency: string) {
    this.dispatchEvent(new CustomEvent("set-metadata-currency", { detail: { value: currency } }));
  }

  // Language/currency names come from the browser, in the viewer's language.
  private _displayName(type: "language" | "currency", code: string): string {
    try {
      const names = new (Intl as any).DisplayNames([this.hass?.language || "en"], { type });
      const name: string = names.of(code) || code;
      return name.charAt(0).toUpperCase() + name.slice(1);
    } catch {
      return code;
    }
  }

  private _renderLocaleSelect(
    type: "language" | "currency",
    value: string,
    haValue: string,
    codes: string[],
    onChange: (code: string) => void,
  ) {
    const label = (code: string) =>
      type === "currency" ? `${code} — ${this._displayName(type, code)}` : this._displayName(type, code);
    const options = codes
      .map((code) => ({ code, text: label(code) }))
      .sort((a, b) => a.text.localeCompare(b.text, this.hass?.language || "en"));
    return html`
      <select
        class="settings-select"
        @change=${(e: Event) => onChange((e.target as HTMLSelectElement).value)}
      >
        <option value="" ?selected=${!value}>${this._t("ui.vivinoAiSettings.followHa", { value: label(haValue) })}</option>
        ${options.map((o) => html`<option value=${o.code} ?selected=${o.code === value}>${o.text}</option>`)}
      </select>
    `;
  }

  render() {
    if (!this.open) return nothing;

    return html`
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" style="max-width:420px" @click=${(e: Event) => e.stopPropagation()}>
          ${dialogClose(this._close, this._t('ui.common.close'))}
          <div class="dialog-header" style="border-bottom:none;padding-bottom:4px">${this._t("ui.vivinoAiSettings.title")}</div>
          <div style="padding:0 24px 20px">

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.enableWhisky}
                @change=${(e: Event) => this._setEnableWhisky((e.target as HTMLInputElement).checked)}
              />
              ${this._t("ui.vivinoAiSettings.enableWhisky")}
            </label>
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.enableCider}
                @change=${(e: Event) => this._setEnableCider((e.target as HTMLInputElement).checked)}
              />
              ${this._t("ui.vivinoAiSettings.enableCider")}
            </label>
          </div>

          <bottle-sizes-editor
            style="display:block;border-bottom:1px solid var(--wc-border)"
            .hass=${this.hass}
            .config=${this.bottleSizes}
          ></bottle-sizes-editor>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.showVivinoAwards}
                @change=${(e: Event) => this.dispatchEvent(new CustomEvent("set-show-vivino-awards", {
                  detail: { value: (e.target as HTMLInputElement).checked },
                  bubbles: true,
                  composed: true,
                }))}
              />
              ${this._t("ui.vivinoAiSettings.showVivinoAwards")}
            </label>
          </div>

          <div class="settings-row">
            <span class="settings-label">${this._t("ui.vivinoAiSettings.defaultWineTypeLabel")}</span>
            <select
              class="settings-select"
              .value=${this.defaultWineType}
              @change=${(e: Event) => this._setDefaultWineType((e.target as HTMLSelectElement).value as WineType)}
            >
              ${getSelectableWineTypes(this.enableWhisky, this.enableCider, this.hass?.language).map(([value, label]) => html`
                <option value=${value} ?selected=${value === this.defaultWineType}>${label}</option>
              `)}
            </select>
          </div>

          <div class="settings-row stacked">
            <span class="settings-label">${this._t("ui.vivinoAiSettings.dispositionDisplayLabel")}</span>
            <div class="pill-group">
              <button
                class="pill ${this.dispositionDisplay === "letter" ? "active" : ""}"
                @click=${() => this._setDispositionDisplay("letter")}
              >${this._t("ui.vivinoAiSettings.dispositionDisplayLetter")}</button>
              <button
                class="pill ${this.dispositionDisplay === "label" ? "active" : ""}"
                @click=${() => this._setDispositionDisplay("label")}
              >${this._t("ui.vivinoAiSettings.dispositionDisplayLabelText")}</button>
              <button
                class="pill ${this.dispositionDisplay === "dot" ? "active" : ""}"
                @click=${() => this._setDispositionDisplay("dot")}
              >${this._t("ui.vivinoAiSettings.dispositionDisplayDot")}</button>
              <button
                class="pill ${this.dispositionDisplay === "off" ? "active" : ""}"
                @click=${() => this._setDispositionDisplay("off")}
              >${this._t("ui.vivinoAiSettings.dispositionDisplayOff")}</button>
            </div>
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.showVintage}
                @change=${(e: Event) => this.dispatchEvent(new CustomEvent("set-show-vintage", {
                  detail: { value: (e.target as HTMLInputElement).checked },
                  bubbles: true,
                  composed: true,
                }))}
              />
              ${this._t("ui.vivinoAiSettings.showVintage")}
            </label>
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.quickAdd}
                @change=${(e: Event) => this.dispatchEvent(new CustomEvent("set-quick-add", {
                  detail: { value: (e.target as HTMLInputElement).checked },
                  bubbles: true,
                  composed: true,
                }))}
              />
              ${this._t("ui.vivinoAiSettings.quickAdd")}
            </label>
          </div>

          <div class="settings-row">
            <span class="settings-label">${this._t("ui.vivinoAiSettings.cardBackgroundLabel")}</span>
            <div class="pill-group" style="align-items:center">
              ${this.cardBackground
                ? html`<span class="bg-thumb" style="background-image:url('${this.cardBackground}')"></span>`
                : html`<span style="color:var(--wc-text-secondary);font-size:0.9em">${this._t("ui.vivinoAiSettings.cardBackgroundTheme")}</span>`}
              <label class="pill" style="display:inline-flex;align-items:center">
                ${this.cardBackground ? this._t("ui.vivinoAiSettings.cardBackgroundChange") : this._t("ui.vivinoAiSettings.cardBackgroundUpload")}
                <input type="file" accept="image/*" hidden @change=${this._onBackgroundPicked} />
              </label>
              ${this.cardBackground
                ? html`<button class="pill" @click=${() => this.dispatchEvent(new CustomEvent("set-card-background", { detail: { value: null } }))}>
                    ${this._t("ui.vivinoAiSettings.cardBackgroundRemove")}
                  </button>`
                : nothing}
            </div>
          </div>

          <div class="settings-row">
            <span class="settings-label">${this._t("ui.vivinoAiSettings.currencyLabel")}</span>
            ${this._renderLocaleSelect("currency", this.metadataCurrency, this.haCurrency, this.supportedCurrencies, (c) => this._setCurrency(c))}
          </div>

          <div class="settings-row">
            <span class="settings-label">${this._t("ui.vivinoAiSettings.languageLabel")}</span>
            ${this._renderLocaleSelect("language", this.metadataLanguage, this.haLanguage, this.supportedLanguages, (l) => this._setLanguage(l))}
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.aiFallbackAlways}
                @change=${(e: Event) => this._setFallback((e.target as HTMLInputElement).checked)}
              />
              ${this._t("ui.vivinoAiSettings.alwaysTryAi")}
            </label>
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.vivinoKeepPhoto}
                @change=${(e: Event) => this._setKeepPhoto((e.target as HTMLInputElement).checked)}
              />
              ${this._t("ui.vivinoAiSettings.keepMyPhoto")}
            </label>
          </div>

          <div class="info-section">
            <h3 class="info-title">🍇🤖 ${this._t("ui.vivinoAiSettings.infoTitle")}</h3>

            <div class="info-block">
              <div class="info-block-title">🍇 ${this._t("ui.vivinoAiSettings.vivinoProvidesTitle")}</div>
              <ul>
                <li>${this._t("ui.vivinoAiSettings.vivinoBottlePhoto")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoCommunityRating")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoDescription")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoFoodPairings")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoAlcohol")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoGrapeInfo")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoDrinkingWindow")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoProfile")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoMarketPrice")}</li>
              </ul>
            </div>

            <div class="info-block">
              <div class="info-block-title">🤖 ${this._t("ui.vivinoAiSettings.aiProvidesTitle")}</div>
              <ul>
                <li>${this._t("ui.vivinoAiSettings.aiEstimatedPrice")}</li>
                <li>${this._t("ui.vivinoAiSettings.aiTastingDescription")}</li>
                <li>${this._t("ui.vivinoAiSettings.aiFoodPairings")}</li>
                <li>${this._t("ui.vivinoAiSettings.aiCriticScores")}</li>
                <li>${this._t("ui.vivinoAiSettings.aiDispositionInfo", {
                  drinkNow: this._t("ui.disposition.drinkNow"),
                  hold: this._t("ui.disposition.hold"),
                  pastPeak: this._t("ui.disposition.pastPeak"),
                  window: this._t("ui.vivinoAiSettings.drinkingWindow"),
                })}</li>
                <li>${this._t("ui.vivinoAiSettings.aiGrapeInfo")}</li>
              </ul>
            </div>

            <p class="info-note">
              ${this._t("ui.vivinoAiSettings.infoNote")}
            </p>
          </div>
          </div>
        </div>
      </div>
    `;
  }
}
