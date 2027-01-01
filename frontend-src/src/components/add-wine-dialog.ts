import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  Wine,
  Cabinet,
  BarcodeLookupResult,
  StorageRow,
  WineType,
  getWineTypeLabels,
  getSelectableWineTypes,
  producerLabel,
  varietyLabel,
  getRackSlots,
  getShelfSlotGroups,
  getSteppedSlotGroups,
  interleaveShelfLanes,
  rowSlotCount,
  isStaggered,
  WINE_TYPE_COLORS,
  WINE_TYPE_INK,
} from "../models";
import { sharedStyles, touchStyles, dialogClose } from "../styles";
import { t } from "../i18n";
import { resizeImageForStorage } from "../utils/image";
import { formatMoney } from "../utils/money";
import { localToday } from "../utils/date";
import {
  Container,
  containerLabel,
  containerOf,
  containerUsage,
  freeAt,
  nextOpenSlot,
  placementIn,
  planSlots,
  sameContainer,
  storageRowFor,
  zoneCapacity,
} from "../utils/location";
import { QuickDestination, Suggestion, quickDestination, suggestDestinations } from "../utils/suggest";
import {
  BottleSizesConfig,
  NO_BOTTLE_SIZES,
  acceptsSize,
  findSize,
  isStandardSize,
  offeredSizes,
  sizeId,
  sizeLabel,
  formatVolume,
} from "../utils/bottle-sizes";

import "./barcode-scanner";
import "./label-camera";
import "./star-rating";

// What wine_cellar/get_vivino_price answers. "exact" is false when Vivino only
// sells another vintage than the bottle's.
interface VivinoOffer {
  price: number;
  currency: string;
  vintage: number | null;
  exact: boolean;
}

// "review" only exists in the quick add, where it stands for the other three.
type Step = "scan" | "review" | "details" | "location" | "confirm";
type ScanMode = "idle" | "barcode" | "label";

@customElement("add-wine-dialog")
export class AddWineDialog extends LitElement {
  @property({ type: Boolean }) open = false;
  @property({ attribute: false }) hass: any;
  @property({ attribute: false }) cabinets: Cabinet[] = [];
  @property({ attribute: false }) wines: Wine[] = [];
  @property({ attribute: false }) preselectedCabinet: string = "";
  @property({ attribute: false }) preselectedRow: number | null = null;
  @property({ attribute: false }) preselectedCol: number | null = null;
  @property({ attribute: false }) preselectedZone: string = "";
  @property({ attribute: false }) preselectedDepth: number = 0;
  @property({ type: Boolean }) buyListMode = false;
  // Quick add: label photo, then a short review with one button to place.
  @property({ type: Boolean }) quickAdd = false;
  @property({ type: Boolean }) enableWhisky = false;
  @property({ type: Boolean }) enableCider = false;
  @property({ attribute: false }) bottleSizes: BottleSizesConfig = NO_BOTTLE_SIZES;
  @property({ type: String }) defaultWineType: WineType = "red";

  @state() private _step: Step = "scan";
  @state() private _scanMode: ScanMode = "idle";
  @state() private _barcode = "";
  @state() private _loading = false;
  @state() private _quantity = 1;
  @state() private _addProgress = 0;
  @state() private _lookupResult: BarcodeLookupResult | null = null;
  @state() private _wineData: Partial<Wine> = {};
  @state() private _error = "";
  @state() private _hasGemini = false;
  // Label photos: AI and/or Vivino's own recognition (app sign-in).
  @state() private _hasLabelScan = false;
  @state() private _vivinoLabelScan = false;
  @state() private _labelLoading = false;
  @state() private _captureStage: "front" | "back" = "front";
  @state() private _frontImageRaw = "";
  @state() private _showBackPrompt = false;
  @state() private _searchResults: BarcodeLookupResult[] = [];
  // Bumped every time the dialog opens. Label recognition waits up to 45
  // seconds on the AI, which is long enough to cancel, close, and start
  // adding a different bottle — and the late reply would then overwrite that
  // bottle's form with the previous one's reading and jump to the details
  // step. Every async handler here checks the session it started in.
  private _session = 0;

  // Volume read on the label that matches none of the sizes, in ml.
  @state() private _unknownVolume = 0;
  @state() private _vivinoOffer: VivinoOffer | null = null;
  @state() private _vivinoPriceLoading = false;
  // Which wine and vintage the last price request was for.
  private _vivinoPriceKey = "";
  private _vivinoPriceRequest: Promise<void> = Promise.resolve();
  // The prices we put in the form ourselves (Vivino's, or the AI's estimate).
  // A field is only refilled while it still holds one of those: what the user
  // typed is never replaced.
  private _filledPrices: { price?: number | null; retail_price?: number | null } = {};

  static styles = [
    sharedStyles,
    css`
      .step-indicator {
        display: flex;
        justify-content: center;
        gap: 8px;
        padding: 12px 20px;
      }

      .step-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--wc-border);
        transition: all 0.2s;
      }

      .step-dot.active {
        background: var(--wc-primary);
        width: 24px;
        border-radius: 4px;
      }

      .step-dot.done {
        background: var(--wc-primary);
      }

      .scan-section {
        padding: 16px 20px;
      }

      .scan-options {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-bottom: 16px;
      }

      .scan-option {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px;
        border: 2px solid rgba(255, 255, 255, 0.2);
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.2s;
        background: rgba(255, 255, 255, 0.06);
        color: var(--wc-text);
        text-align: left;
        font-size: 0.95em;
        width: 100%;
      }

      .scan-option:hover {
        border-color: var(--wc-primary);
        background: rgba(255, 255, 255, 0.12);
      }

      .scan-option-icon {
        font-size: 1.5em;
        flex-shrink: 0;
      }

      .scan-option-text {
        flex: 1;
      }

      .scan-option-title {
        font-weight: 600;
        margin-bottom: 2px;
      }

      .scan-option-desc {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .scan-option.disabled {
        opacity: 0.5;
        cursor: default;
      }

      .barcode-input-row {
        display: flex;
        gap: 8px;
        margin-top: 12px;
      }

      .barcode-input-row input {
        flex: 1;
        padding: 10px 14px;
        border: 2px solid var(--wc-border);
        border-radius: 10px;
        font-size: 1em;
        text-align: center;
        letter-spacing: 2px;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        box-sizing: border-box;
      }

      .barcode-input-row input:focus {
        border-color: var(--wc-primary);
        outline: none;
      }

      .or-divider {
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 14px 0;
        color: var(--wc-text-secondary);
        font-size: 0.85em;
      }

      .or-divider::before,
      .or-divider::after {
        content: "";
        flex: 1;
        height: 1px;
        background: var(--wc-border);
      }

      .search-input {
        width: 100%;
        padding: 10px 14px;
        border: 2px solid var(--wc-border);
        border-radius: 10px;
        font-size: 1em;
        box-sizing: border-box;
        background: var(--wc-field-bg);
        color: var(--wc-text);
      }

      .search-input:focus {
        border-color: var(--wc-primary);
        outline: none;
      }

      .lookup-result {
        background: rgba(114, 47, 55, 0.05);
        border: 1px solid rgba(114, 47, 55, 0.2);
        border-radius: 10px;
        padding: 12px;
        margin-top: 12px;
        text-align: left;
      }

      .lookup-result .result-name {
        font-weight: 600;
        font-size: 1em;
      }

      .lookup-result .result-detail {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        margin-top: 2px;
      }

      .location-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
        gap: 8px;
        margin-top: 12px;
      }

      .suggest-strip {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-bottom: 14px;
        padding: 10px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        background: rgba(114, 47, 55, 0.04);
      }

      .suggest-title {
        font-size: 0.75em;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--wc-text-secondary);
      }

      .suggest-item {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 8px;
        width: 100%;
        text-align: left;
        font: inherit;
        color: inherit;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-field-bg);
        padding: 8px 10px;
        cursor: pointer;
        transition: all 0.15s;
      }

      .suggest-item:hover:not(.full) {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.08);
      }

      .suggest-item.selected {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.12);
      }

      .suggest-item.full {
        cursor: default;
        opacity: 0.65;
      }

      .suggest-item.full .suggest-where {
        text-decoration: line-through;
      }

      .suggest-where {
        font-weight: 600;
        font-size: 0.85em;
      }

      .suggest-why {
        flex: 1 1 130px;
        font-size: 0.78em;
        color: var(--wc-text-secondary);
      }

      .suggest-space {
        font-size: 0.75em;
        white-space: nowrap;
        color: var(--wc-text-secondary);
      }

      .suggest-space.tight {
        color: #c62828;
      }

      .suggest-alt {
        margin: -2px 0 2px 10px;
        font-size: 0.75em;
        color: var(--wc-text-secondary);
      }

      .suggest-alt button {
        font: inherit;
        color: var(--wc-primary);
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        text-decoration: underline;
      }

      .review-photo {
        display: block;
        width: 72px;
        height: 72px;
        object-fit: cover;
        border-radius: 10px;
        margin: 0 auto 12px;
      }

      /* In the quick review the price hint stands between two fields. */
      .dialog-body > .price-hint {
        margin: 0 0 14px;
      }

      .quick-place {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        width: 100%;
        margin-top: 14px;
        padding: 12px 14px;
        text-align: left;
        white-space: normal;
      }

      .quick-place-where {
        font-size: 1.05em;
        font-weight: 700;
      }

      .quick-place-why {
        font-size: 0.85em;
        font-weight: 400;
        opacity: 0.9;
      }

      .quick-none {
        margin-top: 14px;
        text-align: center;
        font-size: 0.85em;
        color: var(--wc-text-secondary);
      }

      .location-cabinet {
        border: 2px solid var(--wc-border);
        border-radius: 10px;
        padding: 12px;
        text-align: center;
        cursor: pointer;
        transition: all 0.2s;
      }

      .location-cabinet:hover {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.05);
      }

      .slot-cell.refused:disabled,
      .slot-zone.refused:disabled,
      .location-cabinet.refused {
        opacity: 0.3;
        cursor: not-allowed;
      }

      .location-cabinet.selected {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.1);
      }

      .location-cabinet .cab-name {
        font-weight: 600;
        font-size: 0.9em;
      }

      .location-cabinet .cab-info {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        margin-top: 4px;
      }

      .slot-picker {
        margin-top: 12px;
        padding: 8px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        overflow-x: auto;
      }

      .slot-rows {
        --slot-gap: 4px;
        display: flex;
        flex-direction: column;
        gap: var(--slot-gap);
        /* A wide rack scrolls sideways rather than shrinking past a fingertip. */
        min-width: calc(var(--slot-cols) * (28px + var(--slot-gap)));
      }

      .slot-row {
        display: flex;
        justify-content: center;
        gap: var(--slot-gap);
      }

      .slot-cell {
        flex: 0 1 calc((100% - (var(--slot-cols) - 1) * var(--slot-gap)) / var(--slot-cols));
        box-sizing: border-box;
        min-width: 0;
        max-width: 56px;
        height: 32px;
        padding: 0;
        border: 1px dashed var(--wc-text-secondary);
        border-radius: 6px;
        background: transparent;
        color: var(--wc-text);
        font: inherit;
        font-size: 0.7em;
        cursor: pointer;
      }

      .slot-cell.filled {
        border: 1px solid rgba(0, 0, 0, 0.25);
        background: var(--slot-color);
        color: var(--slot-ink);
      }

      .slot-cell.next {
        border: 2px solid var(--wc-primary);
      }

      .slot-cell:disabled,
      .slot-zone:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }

      .slot-cell.selected,
      .slot-zone.selected {
        border: 2px solid var(--wc-primary);
        background: var(--wc-primary);
        color: #fff;
        /* A red bottle is nearly the same colour; the ring tells them apart. */
        box-shadow: 0 0 0 2px var(--wc-text);
      }

      .slot-cell:focus-visible,
      .slot-zone:focus-visible {
        outline: 2px solid var(--wc-primary);
        outline-offset: 2px;
      }

      .slot-zone {
        min-height: 32px;
        padding: 4px 10px;
        border: 1px solid var(--wc-border);
        border-radius: 6px;
        background: rgba(114, 47, 55, 0.08);
        color: var(--wc-text);
        font: inherit;
        font-size: 0.8em;
        cursor: pointer;
      }

      .slot-shelf {
        padding: 4px 6px 8px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
      }

      .slot-shelf-label {
        margin-bottom: 4px;
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        text-align: center;
      }

      .slot-boards {
        --slot-gap: 3px;
        --slot-size: calc((100% - (var(--slot-items) - 1) * var(--slot-gap)) / var(--slot-units));
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: calc(var(--slot-units) * 22px + var(--slot-items) * var(--slot-gap));
      }

      .slot-boards .slot-cell {
        flex: 0 0 min(var(--slot-size), 56px);
      }

      .slot-boards .slot-cell.back {
        flex-basis: min(calc(var(--slot-size) * 0.75), 42px);
      }

      .slot-zone-count {
        margin-left: 6px;
        opacity: 0.75;
      }

      .slot-status {
        margin-top: 6px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .price-hint {
        margin-top: 6px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .price-hint-btn {
        display: block;
        margin-top: 6px;
        padding: 4px 10px;
        border: 1px solid var(--wc-primary);
        border-radius: 6px;
        background: transparent;
        color: var(--wc-primary);
        font: inherit;
        cursor: pointer;
      }

      .error-msg {
        color: #c62828;
        font-size: 0.85em;
        margin-top: 8px;
      }

      .loading-spinner {
        display: inline-block;
        width: 20px;
        height: 20px;
        border: 2px solid var(--wc-border);
        border-top-color: var(--wc-primary);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .qty-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-top: 14px;
      }

      .qty-label {
        font-size: 0.85em;
        font-weight: 500;
        color: var(--wc-text-secondary);
      }

      .qty-stepper {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .qty-btn {
        width: 32px;
        height: 32px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        font-size: 1.1em;
        line-height: 1;
        cursor: pointer;
      }

      .qty-btn:hover:not(:disabled) {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
      }

      .qty-btn:disabled {
        opacity: 0.4;
        cursor: default;
      }

      .qty-input {
        width: 56px;
        padding: 6px 4px;
        text-align: center;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        font-size: 1em;
        font-weight: 600;
      }

      .qty-hint {
        margin-top: 6px;
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        line-height: 1.4;
      }

      .confirm-summary {
        background: rgba(128, 128, 128, 0.08);
        border-radius: 10px;
        padding: 16px;
      }

      .confirm-summary .summary-row {
        display: flex;
        justify-content: space-between;
        padding: 4px 0;
        font-size: 0.9em;
      }

      .confirm-summary .summary-label {
        color: var(--wc-text-secondary);
      }

      .confirm-summary .summary-value {
        font-weight: 500;
      }

      .label-loading {
        text-align: center;
        padding: 20px;
      }

      .label-loading .loading-spinner {
        width: 32px;
        height: 32px;
        border-width: 3px;
      }

      .camera-actions {
        display: flex;
        gap: 8px;
        justify-content: center;
        padding: 8px 0;
      }

      .rating-section {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid var(--wc-border);
      }

      .rating-label {
        font-size: 0.85em;
        font-weight: 500;
        color: var(--wc-text-secondary);
        margin-bottom: 6px;
      }

      .search-results {
        margin-top: 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 280px;
        overflow-y: auto;
      }

      .search-results-label {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        margin-bottom: 2px;
      }

      .search-result-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.15s;
        background: transparent;
        text-align: left;
        color: var(--wc-text);
        width: 100%;
        box-sizing: border-box;
      }

      .search-result-item:hover {
        border-color: var(--wc-primary);
        background: var(--wc-hover);
      }

      .search-result-thumb {
        width: 36px;
        height: 48px;
        border-radius: 4px;
        object-fit: cover;
        flex-shrink: 0;
        background: rgba(128, 128, 128, 0.1);
      }

      .search-result-info {
        flex: 1;
        min-width: 0;
      }

      .search-result-name {
        font-weight: 600;
        font-size: 0.9em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .search-result-meta {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin-top: 2px;
      }

      .search-result-rating {
        font-size: 0.8em;
        font-weight: 600;
        color: #f5a623;
        flex-shrink: 0;
      }
    `,
    touchStyles,
  ];

  private get _quick(): boolean {
    return this.quickAdd && !this.buyListMode;
  }

  private get _steps(): Step[] {
    if (this._quick && (this._step === "scan" || this._step === "review")) return ["scan", "review"];
    return this.buyListMode
      ? ["scan", "details", "confirm"]
      : ["scan", "details", "location", "confirm"];
  }

  updated(changedProps: Map<string, unknown>) {
    if (changedProps.has("open")) {
      if (this.open) {
        this._step = "scan";
        this._scanMode = "idle";
        this._barcode = "";
        this._lookupResult = null;
        this._error = "";
        this._loading = false;
        this._quantity = 1;
        this._addProgress = 0;
        this._session++;
        this._vivinoOffer = null;
        this._vivinoPriceLoading = false;
        this._vivinoPriceKey = "";
        this._filledPrices = {};
        this._labelLoading = false;
        this._searchResults = [];
        this._captureStage = "front";
        this._frontImageRaw = "";
        this._showBackPrompt = false;
        this._unknownVolume = 0;
        this._wineData = this._blankWine();
        const session = this._session;
        this._checkCapabilities().then(() => {
          // Straight to the camera, unless another way in was picked meanwhile.
          if (this._quick && this._hasLabelScan && this.open && session === this._session
              && this._step === "scan" && this._scanMode === "idle" && !this._loading) {
            this._scanMode = "label";
          }
        });
      } else {
        // Ensure cameras stop when dialog closes
        this._scanMode = "idle";
      }
    }
  }

  private _blankWine(): Partial<Wine> {
    return {
      name: "",
      winery: "",
      type: this.defaultWineType,
      vintage: null,
      region: "",
      country: "",
      grape_variety: "",
      price: null,
      retail_price: null,
      // Most bottles are entered the day they come home; a buy-list wine
      // gets its date when it moves to the cellar.
      purchase_date: this.buyListMode ? "" : localToday(),
      notes: "",
      user_rating: null,
      tasting_notes: null,
      cabinet_id: this.preselectedCabinet || "",
      row: this.preselectedRow,
      col: this.preselectedCol,
      depth: this.preselectedDepth || 0,
      zone: this.preselectedZone || "",
    };
  }

  private async _checkCapabilities() {
    try {
      const result = await this.hass.callWS({
        type: "wine_cellar/get_capabilities",
      });
      this._hasGemini = result?.has_gemini || false;
      this._vivinoLabelScan = !!result?.vivino_label_scan;
      this._hasLabelScan = this._hasGemini || this._vivinoLabelScan;
    } catch {
      this._hasGemini = false;
      this._hasLabelScan = false;
      this._vivinoLabelScan = false;
    }
  }

  private _close() {
    this._scanMode = "idle";
    this.open = false;
    this.dispatchEvent(new CustomEvent("close"));
  }

  /** Hand off to the wine-list scanner: the card closes this dialog and opens that one. */
  private _openScanList() {
    this._close();
    this.dispatchEvent(new CustomEvent("scan-list"));
  }

  private async _lookupBarcode() {
    if (!this._barcode.trim()) return;
    const session = this._session;
    this._loading = true;
    this._error = "";

    try {
      const result = await this.hass.callWS({
        type: "wine_cellar/lookup_barcode",
        barcode: this._barcode.trim(),
      });

      if (session !== this._session) return;
      if (result.result) {
        this._lookupResult = result.result;
        this._wineData = {
          ...this._wineData,
          barcode: this._barcode.trim(),
          name: result.result.name || "",
          winery: result.result.winery || "",
          type: result.result.type || "red",
          vintage: result.result.vintage,
          region: result.result.region || "",
          country: result.result.country || "",
          grape_variety: result.result.grape_variety || "",
          rating: result.result.rating,
          ratings_count: result.result.ratings_count || null,
          vivino_id: result.result.vivino_id || null,
          image_url: result.result.image_url || "",
          description: result.result.description || "",
          food_pairings: result.result.food_pairings || "",
          alcohol: result.result.alcohol || "",
          serving_temp: result.result.serving_temp || "",
          vivino_updated_at: result.result.source === "vivino" ? new Date().toISOString() : this._wineData.vivino_updated_at,
          vivino_checked_at: result.result.source === "vivino" ? new Date().toISOString() : this._wineData.vivino_checked_at,
        };
        this._step = this._quick ? "review" : "details";
        this._requestVivinoPrice();
      } else {
        this._wineData = { ...this._wineData, barcode: this._barcode.trim() };
        this._onBarcodeLookupFailed(this._t("ui.addWine.noBarcodeMatch"));
      }
    } catch (err) {
      if (session !== this._session) return;
      this._wineData = { ...this._wineData, barcode: this._barcode.trim() };
      this._onBarcodeLookupFailed(this._t("ui.addWine.barcodeLookupFailed"));
    }

    this._loading = false;
  }

  private _onBarcodeLookupFailed(reason: string) {
    // Not every bottle has a scannable/known barcode — fall back to AI
    // label recognition automatically instead of dead-ending on "enter
    // details manually" when it's available.
    if (this._hasLabelScan) {
      this._scanMode = "label";
      this._labelLoading = false;
      this._showBackPrompt = false;
      this._captureStage = "front";
      this._frontImageRaw = "";
      this._error = this._t("ui.addWine.takePhotoInstead", { reason });
    } else {
      this._error = this._t("ui.addWine.enterManually", { reason });
    }
  }

  private async _searchWine() {
    const session = this._session;
    const input = this.shadowRoot?.querySelector(
      ".search-input"
    ) as HTMLInputElement;
    if (!input?.value.trim()) return;

    this._loading = true;
    this._error = "";
    this._searchResults = [];

    try {
      const result = await this.hass.callWS({
        type: "wine_cellar/search_wine",
        query: input.value.trim(),
      });

      if (session !== this._session) return;
      if (result.results && result.results.length > 0) {
        this._searchResults = result.results;
      } else {
        this._error = this._t("ui.addWine.noResultsFound");
      }
    } catch {
      this._error = this._t("ui.addWine.searchFailed");
    }

    this._loading = false;
  }

  private _selectSearchResult(item: BarcodeLookupResult) {
    this._lookupResult = item;
    this._wineData = {
      ...this._wineData,
      name: item.name || "",
      winery: item.winery || "",
      type: item.type || "red",
      vintage: item.vintage,
      region: item.region || "",
      country: item.country || "",
      grape_variety: item.grape_variety || "",
      rating: item.rating,
      ratings_count: item.ratings_count || null,
      vivino_id: item.vivino_id || null,
      image_url: item.image_url || "",
      description: item.description || "",
      food_pairings: item.food_pairings || "",
      alcohol: item.alcohol || "",
      serving_temp: item.serving_temp || "",
      vivino_updated_at: new Date().toISOString(),
      vivino_checked_at: new Date().toISOString(),
    };
    this._searchResults = [];
    this._step = this._quick ? "review" : "details";
    this._requestVivinoPrice();
  }

  private _requestVivinoPrice() {
    this._vivinoPriceRequest = this._fetchVivinoPrice();
  }

  // Vivino's current selling price for the wine in the form, once its Vivino
  // page is known, and again when the vintage changes.
  private async _fetchVivinoPrice() {
    const { vintage } = this._wineData;
    // Vivino sells 75 cl bottles: its price says nothing about a magnum's.
    const vivinoId = isStandardSize(this._wineData) ? this._wineData.vivino_id : undefined;
    const key = vivinoId ? `${vivinoId}/${vintage || ""}` : "";
    if (key === this._vivinoPriceKey) return;
    this._vivinoPriceKey = key;
    this._vivinoOffer = null;
    this._vivinoPriceLoading = false;
    this._clearFilledPrices();
    if (!vivinoId) return;
    const session = this._session;
    this._vivinoPriceLoading = true;
    let offer: VivinoOffer | null = null;
    try {
      const result = await this.hass.callWS({
        type: "wine_cellar/get_vivino_price",
        vivino_id: Number(vivinoId),
        vintage: vintage || null,
      });
      offer = result?.offer || null;
    } catch (err) {
      console.debug("Wine Cellar: no Vivino price", err);
    }
    // The dialog was reopened, or another vintage was typed meanwhile.
    if (session !== this._session || key !== this._vivinoPriceKey) return;
    this._vivinoPriceLoading = false;
    this._vivinoOffer = offer;
    // Another vintage's price can be far off: shown, but only used on request.
    if (offer?.exact) this._useVivinoPrice();
  }

  // Drops a price we filled in for the previous vintage.
  private _clearFilledPrices() {
    const updates: Partial<Wine> = {};
    if (this._offerFilled("price")) updates.price = null;
    if (this._offerFilled("retail_price")) updates.retail_price = null;
    if (Object.keys(updates).length) this._wineData = { ...this._wineData, ...updates };
  }

  // True while a field still holds the Vivino price we put there.
  private _offerFilled(field: "price" | "retail_price"): boolean {
    const filled = this._filledPrices[field];
    return this._vivinoFilled && filled != null && this._wineData[field] === filled;
  }
  private _vivinoFilled = false;

  private _canFill(field: "price" | "retail_price"): boolean {
    const current = this._wineData[field];
    return !current || current === this._filledPrices[field];
  }

  // Purchase price and current value; the buy list has no purchase yet, and a
  // gift has no purchase price.
  private _useVivinoPrice() {
    const offer = this._vivinoOffer;
    if (!offer) return;
    const updates: Partial<Wine> = {};
    if (!this.buyListMode && !this._wineData.gift && this._canFill("price")) {
      updates.price = offer.price;
    }
    if (this._canFill("retail_price")) {
      updates.retail_price = offer.price;
      updates.retail_price_currency = offer.currency;
    }
    this._filledPrices = { ...this._filledPrices, ...updates };
    this._vivinoFilled = true;
    this._wineData = { ...this._wineData, ...updates };
  }

  private _renderVivinoPrice() {
    if (this._vivinoPriceLoading) {
      return html`<div class="price-hint" role="status">${this._t("ui.addWine.vivinoPriceLoading")}</div>`;
    }
    const offer = this._vivinoOffer;
    if (!offer) return nothing;
    const price = formatMoney(offer.price, offer.currency, this.hass?.language);
    const usable =
      (!this.buyListMode && !this._wineData.gift && this._canFill("price") && this._wineData.price !== offer.price) ||
      (this._canFill("retail_price") && this._wineData.retail_price !== offer.price);
    return html`
      <div class="price-hint" role="status">
        ${offer.exact
          ? this._t("ui.addWine.vivinoPrice", { price })
          : offer.vintage
            ? this._t(this._wineData.vintage ? "ui.addWine.vivinoPriceOtherVintage" : "ui.addWine.vivinoPriceOfVintage", { price, vintage: offer.vintage })
            : this._t("ui.addWine.vivinoPriceUnknownVintage", { price })}
        ${usable
          ? html`<button type="button" class="price-hint-btn" @click=${this._useVivinoPrice}>
              ${this._t("ui.addWine.vivinoPriceUse")}
            </button>`
          : nothing}
      </div>
    `;
  }

  private _onBarcodeDetected(e: CustomEvent) {
    this._barcode = e.detail.barcode;
    this._scanMode = "idle";
    this._lookupBarcode();
  }

  private _onLabelPhotoCaptured(e: CustomEvent) {
    if (this._captureStage === "front") {
      this._frontImageRaw = e.detail.image;
      this._showBackPrompt = true;
    } else {
      this._finishLabelScan(e.detail.image);
    }
  }

  private async _finishLabelScan(backImageRaw?: string) {
    const session = this._session;
    this._showBackPrompt = false;
    this._labelLoading = true;
    this._error = "";

    try {
      const result = await this.hass.callWS({
        type: "wine_cellar/recognize_label",
        image: this._frontImageRaw,
        ...(backImageRaw ? { back_image: backImageRaw } : {}),
      });

      // The slowest wait in the app. If the dialog was reopened meanwhile,
      // this reading belongs to a bottle the user has moved on from.
      if (session !== this._session) return;
      if (result.result) {
        // Resize captured photos to thumbnails for storage
        const thumbUrl = await resizeImageForStorage(this._frontImageRaw);
        const backThumbUrl = backImageRaw ? await resizeImageForStorage(backImageRaw) : "";
        const r = result.result;
        // Vivino's own label recognition names the exact Vivino vintage, so
        // the bottle gets its vivino_id and rating straight away; an AI
        // reading gets them later from the background Vivino lookup.
        const fromVivino = r.source === "vivino_label";
        const now = new Date().toISOString();
        this._wineData = {
          ...this._wineData,
          name: r.name || "",
          winery: r.winery || "",
          type: r.type || "red",
          vintage: r.vintage,
          region: r.region || "",
          country: r.country || "",
          grape_variety: r.grape_variety || "",
          disposition: r.disposition || "",
          drink_by: r.drink_by || "",
          drink_window: r.drink_window || "",
          peak_window: r.peak_window || "",
          description: r.description || "",
          retail_price: r.estimated_price || null,
          ai_ratings: r.ai_ratings || null,
          alcohol: r.alcohol || "",
          serving_temp: r.serving_temp || "",
          notes: r.notes || "",
          barcode: r.barcode || this._wineData.barcode || "",
          image_url: thumbUrl,
          back_image_url: backThumbUrl,
          // Only when the volume is printed on the label and sizes are on.
          bottle_size: r.bottle_size,
          ...(fromVivino ? {} : { ai_updated_at: now, ai_checked_at: now }),
          // Vivino's own label recognition names the exact vintage; after an
          // AI reading, the backend ties the wine to Vivino when it finds a
          // trustworthy match. Either way: id, rating and Vivino's window.
          ...(r.vivino_id
            ? {
                vivino_id: r.vivino_id,
                rating: r.rating ?? null,
                ratings_count: r.ratings_count || null,
                ...(fromVivino && r.alcohol ? { alcohol: r.alcohol } : {}),
                vivino_updated_at: now,
                vivino_checked_at: now,
              }
            : {}),
        };
        this._unknownVolume = r.volume_ml && !r.bottle_size ? r.volume_ml : 0;
        this._dropUnfitPlace();
        this._filledPrices = { retail_price: this._wineData.retail_price };
        this._vivinoFilled = false;
        this._scanMode = "idle";
        this._step = this._quick ? "review" : "details";
        this._requestVivinoPrice();
        this._captureStage = "front";
        this._frontImageRaw = "";
      } else {
        // Show specific error from backend if available
        const errorDetail = result.error || this._t("ui.addWine.unknownError");
        this._error = this._t("ui.addWine.labelRecognitionFailed", { error: errorDetail });
        console.error("Wine Cellar: label recognition failed:", errorDetail);
      }
    } catch (err: any) {
      if (session !== this._session) return;
      const msg = err?.message || String(err);
      console.error("Wine Cellar: label recognition error:", msg);
      this._error = this._t("ui.addWine.labelRecognitionError", { msg });
    }

    this._labelLoading = false;
  }

  // Shorthand for t(key, this.hass?.language, params) — see wine-cellar-card.ts.
  private _t(key: string, params?: Record<string, string | number>): string {
    return t(key, this.hass?.language, params);
  }

  private _goToStep(step: Step) {
    this._step = step;
  }

  // Whether the bottle being added may go to this zone ("" = the rack's grid).
  private _fits(cabinet: Cabinet | undefined, zone = ""): boolean {
    return acceptsSize(this.bottleSizes, cabinet, zone, this._wineData);
  }

  // Whether any part of the rack takes the bottle being added.
  private _fitsSomewhere(cabinet: Cabinet): boolean {
    return (
      (getRackSlots(cabinet).length > 0 && this._fits(cabinet)) ||
      (cabinet.storage_rows || []).some((sr) => this._fits(cabinet, `storage-${sr.row}`))
    );
  }

  private _setBottleSize(id: string) {
    const updates: Partial<Wine> = { bottle_size: id };
    // A value filled in by a lookup was for the previous size.
    if (this._wineData.retail_price && this._wineData.retail_price === this._filledPrices.retail_price) {
      updates.retail_price = null;
    }
    this._wineData = { ...this._wineData, ...updates };
    this._unknownVolume = 0;
    this._dropUnfitPlace();
    this._requestVivinoPrice();
  }

  // The place tapped on the rack may not take the bottle's size: choose again.
  private _dropUnfitPlace() {
    const cabinet = this.cabinets.find((c) => c.id === this._wineData.cabinet_id);
    if (cabinet && !this._fits(cabinet, this._wineData.zone)) {
      this._wineData = { ...this._wineData, cabinet_id: "", row: null, col: null, zone: "", depth: 0 };
    }
  }

  private _updateField(field: string, value: any) {
    this._wineData = { ...this._wineData, [field]: value };
  }

  // Same split as the wine-detail edit form: drink_by is the end year, the
  // start year is read from / written back into the stored drink_window
  // "YYYY-YYYY" string, so the two forms always agree on what it holds.
  private _drinkFrom(): string {
    const m = (this._wineData.drink_window || "").match(/\b(?:19|20)\d{2}\b/);
    return m ? m[0] : "";
  }

  private _updateDrinkWindowPart(part: "from" | "by", value: string) {
    const from = (part === "from" ? value : this._drinkFrom()).trim();
    const by = (part === "by" ? value : this._wineData.drink_by || "").trim();
    this._wineData = {
      ...this._wineData,
      ...(part === "by" ? { drink_by: value } : {}),
      drink_window: from && by ? `${from}-${by}` : from || by || "",
    };
  }

  private _zoneUsage(sr: StorageRow) {
    const cabinet = this.cabinets.find((c) => c.id === this._wineData.cabinet_id);
    const container: Container = {
      cabinetId: this._wineData.cabinet_id || "",
      kind: "zone",
      zone: `storage-${sr.row}`,
      row: null,
      col: null,
    };
    return containerUsage(container, cabinet, this.wines);
  }

  private _selectZone(sr: StorageRow) {
    // Adding a bottle used to append past the end of a full bin, silently
    // growing it beyond its configured capacity. Refuse instead, the way
    // drag-and-drop and paste already do.
    const { used, capacity, nextDepth, full } = this._zoneUsage(sr);
    const label = sr.name || (sr.type === "box" ? this._t("ui.addWine.thisBox") : sr.type === "shelf" ? this._t("ui.addWine.thisShelf") : sr.type === "stepped" ? this._t("ui.addWine.thisStepped") : this._t("ui.addWine.thisBin"));
    if (full) {
      this._error = this._t("ui.addWine.zoneFull", { label, used, capacity });
      return;
    }
    this._error = "";
    this._wineData = {
      ...this._wineData,
      zone: `storage-${sr.row}`,
      row: null,
      col: null,
      depth: nextDepth,
    };
  }

  // Send the bottle to a container the suggestion strip proposed, landing on
  // its first free depth.
  private _applyContainer(c: Container) {
    const cabinet = this.cabinets.find((cab) => cab.id === c.cabinetId);
    const patch = placementIn(c, cabinet, this.wines);
    if (!patch) {
      this._error = this._t("ui.addWine.containerFull", { label: containerLabel(c, this.cabinets, this.hass?.language) });
      return;
    }
    this._error = "";
    this._wineData = { ...this._wineData, ...patch };
  }

  // Quick add: put the bottles in the suggested place, without more questions.
  private async _placeQuick(place: QuickDestination) {
    if (this._loading) return;
    const session = this._session;
    this._loading = true;
    this._error = "";
    // The Vivino price is usually still on its way this early; it must not be
    // lost, but it must not hold the bottle back either.
    await Promise.race([this._vivinoPriceRequest, new Promise((r) => setTimeout(r, 4000))]);
    if (session !== this._session || !this.open) return;
    this._wineData = { ...this._wineData, ...place.placement };
    await this._addWine();
    // Still open: it failed. The next try chooses its place afresh.
    if (this.open && session === this._session) this._clearPlacement();
  }

  private _clearPlacement() {
    this._wineData = { ...this._wineData, cabinet_id: "", row: null, col: null, zone: "", depth: 0 };
  }

  // Back to the quick review from the full form's steps.
  private _backToReview() {
    this._clearPlacement();
    this._error = "";
    this._step = "review";
  }

  // Back to the photo, with an empty form: nothing of the first reading (its
  // Vivino page, its price) may stay on the next one.
  private _quickRestart() {
    this._error = "";
    this._unknownVolume = 0;
    this._wineData = this._blankWine();
    this._lookupResult = null;
    this._vivinoOffer = null;
    this._vivinoPriceLoading = false;
    this._vivinoPriceKey = "";
    this._filledPrices = {};
    this._vivinoFilled = false;
    this._captureStage = "front";
    this._frontImageRaw = "";
    this._showBackPrompt = false;
    this._scanMode = this._hasLabelScan ? "label" : "idle";
    this._step = "scan";
  }

  private _planSlots(count: number): { row: number | null; col: number | null; zone: string; depth: number }[] {
    return planSlots(this._wineData, this.cabinets, this.wines, count);
  }

  // Free space at the chosen destination; null when there is no limit.
  private _availableSlots(): number | null {
    const free = freeAt(this._wineData, this.cabinets, this.wines);
    return Number.isFinite(free) ? free : null;
  }

  private _setQuantity(value: number) {
    const available = this._availableSlots();
    const max = available === null ? 99 : Math.max(1, Math.min(99, available));
    this._quantity = Math.max(1, Math.min(max, Math.round(value) || 1));
  }

  private async _addWine() {
    this._loading = true;
    try {
      if (this.buyListMode) {
        await this.hass.callWS({
          type: "wine_cellar/add_to_buy_list",
          wine: this._wineData,
        });
        this.dispatchEvent(
          new CustomEvent("buy-list-updated", { bubbles: true, composed: true })
        );
      } else {
        const slots = this._planSlots(this._quantity);
        if (!slots.length) {
          this._error = this._t("ui.addWine.noFreeSlot");
          this._loading = false;
          return;
        }
        // Each bottle is added at its own slot, so identical bottles never
        // stack on top of each other.
        const addedIds: string[] = [];
        for (let i = 0; i < slots.length; i++) {
          this._addProgress = i + 1;
          const result = await this.hass.callWS({
            type: "wine_cellar/add_wine",
            wine: { ...this._wineData, ...slots[i] },
          });
          if (result?.wine?.id) addedIds.push(result.wine.id);
        }

        // A bin is a pile: what you just put in sits on top, so the new
        // bottles take the first slots and the rest shift down. One call
        // renumbers the bin; listing only the new ids is enough, the backend
        // appends the others in their existing order. Shelf/quinconce zones
        // are the opposite — every slot is a fixed physical position (the
        // depth each bottle was just given via slots[i], picked from the
        // exact dot clicked) — reordering them would scramble every other
        // bottle already sitting in that zone.
        const cabinet = this.cabinets.find((c) => c.id === this._wineData.cabinet_id);
        const destRow = storageRowFor(cabinet, this._wineData.zone || "");
        const isSlotZone = destRow?.type === "shelf" || destRow?.type === "stepped";
        if (this._wineData.zone && addedIds.length && !isSlotZone) {
          await this.hass.callWS({
            type: "wine_cellar/reorder_zone",
            cabinet_id: this._wineData.cabinet_id,
            zone: this._wineData.zone,
            wine_ids: addedIds,
          });
        }
        this.dispatchEvent(
          new CustomEvent("wine-added", { bubbles: true, composed: true })
        );
      }
      this._close();
    } catch (err: any) {
      this._error = this._t(
        err?.code === "size_not_accepted"
          ? "ui.bottleSizes.noPlace"
          : this.buyListMode
            ? "ui.addWine.addToBuyListFailed"
            : "ui.addWine.addWineFailed"
      );
    }
    this._addProgress = 0;
    this._loading = false;
  }

  private async _quickAddToBuyList() {
    if (!this._wineData.name) return;
    this._loading = true;
    try {
      await this.hass.callWS({
        type: "wine_cellar/add_to_buy_list",
        wine: this._wineData,
      });
      this.dispatchEvent(
        new CustomEvent("buy-list-updated", { bubbles: true, composed: true })
      );
      this._close();
    } catch (err) {
      this._error = this._t("ui.addWine.addToBuyListFailed");
    }
    this._loading = false;
  }

  private _renderStepIndicator() {
    const currentIdx = this._steps.indexOf(this._step);
    return html`
      <div class="step-indicator">
        ${this._steps.map(
          (s, i) => html`
            <div
              class="step-dot ${i === currentIdx ? "active" : ""} ${i < currentIdx ? "done" : ""}"
            ></div>
          `
        )}
      </div>
    `;
  }

  private _renderScanStep() {
    // Barcode camera mode
    if (this._scanMode === "barcode") {
      return html`
        <div class="scan-section">
          <barcode-scanner
            .hass=${this.hass}
            .active=${true}
            @barcode-detected=${this._onBarcodeDetected}
            @scanner-error=${(e: CustomEvent) => { this._error = e.detail.error; this._scanMode = "idle"; }}
          ></barcode-scanner>
          ${this._loading
            ? html`<div class="label-loading"><span class="loading-spinner"></span><div style="margin-top: 8px">${this._t("ui.addWine.lookingUpBarcode")}</div></div>`
            : nothing}
          ${this._error ? html`<div class="error-msg">${this._error}</div>` : nothing}
          <div class="camera-actions">
            <button class="btn btn-outline" @click=${() => { this._scanMode = "idle"; this._error = ""; }}>${this._t("ui.addWine.cancelScan")}</button>
          </div>
        </div>
        <div class="dialog-footer">
          <button class="btn btn-outline" @click=${this._close}>${this._t("ui.common.cancel")}</button>
        </div>
      `;
    }

    // Label camera mode
    if (this._scanMode === "label") {
      return html`
        <div class="scan-section">
          ${this._labelLoading
            ? html`
                <div class="label-loading">
                  <span class="loading-spinner"></span>
                  <div style="margin-top: 8px">${this._vivinoLabelScan ? this._t("ui.addWine.recognizingLabelVivino") : this._t("ui.addWine.analyzingLabel")}</div>
                </div>
              `
            : this._showBackPrompt
              ? html`
                  <div style="text-align:center;padding:24px 12px">
                    <div style="font-size:2em;margin-bottom:8px">✅</div>
                    <div style="margin-bottom:12px;font-weight:500">${this._t("ui.addWine.frontLabelCaptured")}</div>
                    <p style="font-size:0.85em;color:var(--wc-text-secondary);margin-bottom:16px">
                      ${this._t("ui.addWine.addBackPhotoQuestion")}
                    </p>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
                      <button class="btn btn-primary" @click=${() => { this._showBackPrompt = false; this._captureStage = "back"; }}>${this._t("ui.addWine.addBackPhotoBtn")}</button>
                      <button class="btn btn-outline" @click=${() => this._finishLabelScan()}>${this._t("ui.addWine.skipUseFrontOnly")}</button>
                    </div>
                  </div>
                `
              : html`
                  ${this._captureStage === "back"
                    ? html`<div class="hint" style="text-align:center;margin-bottom:6px">${this._t("ui.addWine.photographBackLabel")}</div>`
                    : nothing}
                  <label-camera
                    .hass=${this.hass}
                    .active=${true}
                    @photo-captured=${this._onLabelPhotoCaptured}
                  ></label-camera>
                `}
          ${this._error ? html`<div class="error-msg">${this._error}</div>` : nothing}
          <div class="camera-actions">
            <button class="btn btn-outline" @click=${() => {
              this._scanMode = "idle";
              this._error = "";
              this._labelLoading = false;
              this._showBackPrompt = false;
              this._captureStage = "front";
              this._frontImageRaw = "";
            }}>${this._t("ui.common.cancel")}</button>
          </div>
        </div>
        <div class="dialog-footer">
          <button class="btn btn-outline" @click=${this._close}>${this._t("ui.common.cancel")}</button>
        </div>
      `;
    }

    // Idle mode - show options
    return html`
      <div class="scan-section">
        <div class="scan-options">
          <button class="scan-option" @click=${() => { this._scanMode = "barcode"; this._error = ""; }}>
            <span class="scan-option-icon">📷</span>
            <div class="scan-option-text">
              <div class="scan-option-title">${this._t("ui.addWine.scanBarcodeTitle")}</div>
              <div class="scan-option-desc">${this._t("ui.addWine.scanBarcodeDesc")}</div>
            </div>
          </button>

          <button
            class="scan-option ${this._hasLabelScan ? "" : "disabled"}"
            @click=${() => this._hasLabelScan && (() => { this._scanMode = "label"; this._error = ""; })()}
            title=${this._hasLabelScan ? "" : this._t("ui.addWine.configureLabelScanTitle")}
          >
            <span class="scan-option-icon">🤖</span>
            <div class="scan-option-text">
              <div class="scan-option-title">${this._t("ui.addWine.recognizeLabelTitle")}</div>
              <div class="scan-option-desc">
                ${this._hasLabelScan
                  ? this._t("ui.addWine.takePhotoOfLabel")
                  : this._t("ui.addWine.requiresLabelScan")}
              </div>
            </div>
          </button>

          <button
            class="scan-option ${this._hasGemini ? "" : "disabled"}"
            @click=${() => this._hasGemini && this._openScanList()}
            title=${this._hasGemini ? "" : this._t("ui.addWine.configureGeminiTitle")}
          >
            <span class="scan-option-icon">🍽️</span>
            <div class="scan-option-text">
              <div class="scan-option-title">${this._t("ui.addWine.scanListTitle")}</div>
              <div class="scan-option-desc">
                ${this._hasGemini
                  ? this._t("ui.addWine.scanListDesc")
                  : this._t("ui.addWine.requiresGeminiKey")}
              </div>
            </div>
          </button>
        </div>

        <div class="or-divider">${this._t("ui.addWine.orEnterManually")}</div>

        <div class="barcode-input-row">
          <input
            type="text"
            placeholder="${this._t('ui.addWine.barcodePlaceholder')}"
            .value=${this._barcode}
            @input=${(e: InputEvent) =>
              (this._barcode = (e.target as HTMLInputElement).value)}
            @keypress=${(e: KeyboardEvent) =>
              e.key === "Enter" && this._lookupBarcode()}
          />
          <button class="btn btn-primary" @click=${this._lookupBarcode}>
            ${this._loading
              ? html`<span class="loading-spinner"></span>`
              : this._t("ui.addWine.lookUpBtn")}
          </button>
        </div>

        ${this._lookupResult
          ? html`
              <div class="lookup-result">
                <div class="result-name">${this._lookupResult.name}</div>
                <div class="result-detail">
                  ${this._lookupResult.winery}
                  ${this._lookupResult.vintage
                    ? ` · ${this._lookupResult.vintage}`
                    : ""}
                </div>
              </div>
            `
          : nothing}

        <div class="or-divider">${this._t("ui.addWine.orSearchByName")}</div>

        <div class="barcode-input-row">
          <input
            class="search-input"
            type="text"
            placeholder="${this._t('ui.addWine.searchNamePlaceholder')}"
            @keypress=${(e: KeyboardEvent) =>
              e.key === "Enter" && this._searchWine()}
          />
          <button class="btn btn-outline" @click=${this._searchWine}>
            ${this._loading
              ? html`<span class="loading-spinner"></span>`
              : this._t("ui.addWine.searchBtn")}
          </button>
        </div>

        ${this._searchResults.length > 0
          ? html`
              <div class="search-results">
                <div class="search-results-label">
                  ${this._t("ui.addWine.resultsCount", { n: this._searchResults.length, plural: this._searchResults.length > 1 ? "s" : "" })}
                </div>
                ${this._searchResults.map(
                  (item) => html`
                    <button
                      class="search-result-item"
                      @click=${() => this._selectSearchResult(item)}
                    >
                      ${item.image_url
                        ? html`<img class="search-result-thumb" src="${item.image_url}" alt="" />`
                        : html`<div class="search-result-thumb" style="display:flex;align-items:center;justify-content:center;font-size:1.2em;">🍷</div>`}
                      <div class="search-result-info">
                        <div class="search-result-name">${item.name || this._t("ui.addWine.unknownName")}</div>
                        <div class="search-result-meta">
                          ${item.winery || ""}${item.vintage ? ` · ${item.vintage}` : ""}${item.region ? ` · ${item.region}` : ""}
                        </div>
                      </div>
                      ${item.rating
                        ? html`<span class="search-result-rating">★ ${item.rating.toFixed(1)}</span>`
                        : nothing}
                    </button>
                  `
                )}
              </div>
            `
          : nothing}

        ${this._error
          ? html`<div class="error-msg">${this._error}</div>`
          : nothing}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${this._close}>${this._t("ui.common.cancel")}</button>
        <button
          class="btn btn-outline"
          @click=${() => this._goToStep("details")}
        >
          ${this._t("ui.addWine.skipManualEntry")}
        </button>
      </div>
    `;
  }

  // Name, producer, vintage, type and purchase price: shared by the details
  // step and the quick add's review.
  private _renderIdentityFields() {
    return html`
      <div class="form-group">
        <label>${this._t("ui.addWine.wineNameLabel")}</label>
        <input
          type="text"
          .value=${this._wineData.name || ""}
          @input=${(e: InputEvent) =>
            this._updateField("name", (e.target as HTMLInputElement).value)}
        />
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>${producerLabel(this._wineData.type, this.hass?.language)}</label>
          <input
            type="text"
            .value=${this._wineData.winery || ""}
            @input=${(e: InputEvent) =>
              this._updateField("winery", (e.target as HTMLInputElement).value)}
          />
        </div>
        <div class="form-group">
          <label>${this._t("ui.addWine.vintageLabel")}</label>
          <input
            type="number"
            .value=${this._wineData.vintage?.toString() || ""}
            @input=${(e: InputEvent) =>
              this._updateField("vintage", parseInt((e.target as HTMLInputElement).value) || null)}
            @change=${() => this._requestVivinoPrice()}
          />
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>${this._t("ui.addWine.typeLabel")}</label>
          <select
            @change=${(e: Event) =>
              this._updateField("type", (e.target as HTMLSelectElement).value)}
          >
            ${getSelectableWineTypes(this.enableWhisky, this.enableCider, this.hass?.language).map(
              ([value, label]) =>
                html`<option value=${value} ?selected=${(this._wineData.type || "red") === value}>${label}</option>`
            )}
          </select>
        </div>
        <div class="form-group">
          <div class="label-row">
            <label>${this._t("ui.addWine.purchasePriceLabel")}</label>
            <label class="inline-check" title="${this._t("ui.wineDetail.giftTitle")}">
              <input type="checkbox" .checked=${!!this._wineData.gift}
                @change=${(e: Event) => {
                  const gift = (e.target as HTMLInputElement).checked;
                  this._wineData = { ...this._wineData, gift, ...(gift ? { price: null } : {}) };
                }} />
              ${this._t("ui.wineDetail.giftLabel")}
            </label>
          </div>
          <input
            type="number"
            step="0.01"
            ?disabled=${!!this._wineData.gift}
            placeholder=${this._wineData.gift ? "—" : ""}
            .value=${this._wineData.price?.toString() || ""}
            @input=${(e: InputEvent) =>
              this._updateField("price", parseFloat((e.target as HTMLInputElement).value) || null)}
          />
        </div>
      </div>
    `;
  }

  private _renderSizeField() {
    return this.bottleSizes.enabled
      ? html`<div class="form-group">
          <label>${this._t("ui.bottleSizes.fieldLabel")}</label>
          <select @change=${(e: Event) => this._setBottleSize((e.target as HTMLSelectElement).value)}>
            ${offeredSizes(this.bottleSizes, [this._wineData.bottle_size]).map(
              (s) => html`<option value=${s.id} ?selected=${s.id === sizeId(this._wineData)}>
                ${sizeLabel(s, this.bottleSizes, this.hass?.language)}
              </option>`
            )}
          </select>
          ${this._unknownVolume
            ? html`<div class="price-hint" role="status">
                ${this._t("ui.bottleSizes.labelVolumeUnknown", {
                  volume: formatVolume(this._unknownVolume, this.bottleSizes.unit, this.hass?.language),
                })}
              </div>`
            : nothing}
        </div>`
      : nothing;
  }

  // The quick add's only form: what identifies the bottle, how many, and one
  // button that puts them in the best place the cellar suggests.
  private _renderReviewStep() {
    const d = this._wineData;
    const place = quickDestination(d, this.wines, this.cabinets, this._quantity, this.hass?.language, this.bottleSizes);
    const enough = !!place && place.room >= this._quantity;
    return html`
      <div class="dialog-body">
        ${d.image_url ? html`<img class="review-photo" src=${d.image_url} alt="" />` : nothing}
        ${this._renderIdentityFields()}
        ${this._renderVivinoPrice()}
        ${this._renderSizeField()}
        ${this._renderQuantityStepper(99)}
        ${place
          ? html`
              <button
                class="btn btn-primary quick-place"
                ?disabled=${!enough || !d.name?.trim() || this._loading}
                @click=${() => this._placeQuick(place)}
              >
                <span class="quick-place-where">
                  ${this._loading
                    ? html`<span class="loading-spinner"></span>${this._addProgress && this._quantity > 1
                        ? html` ${this._addProgress}/${this._quantity}`
                        : nothing}`
                    : this._t("ui.addWine.quickPutIn", { label: place.label })}
                </span>
                <span class="quick-place-why">
                  ${!enough
                    ? this._t("ui.addWine.quickTooMany", { n: place.room, count: this._quantity })
                    : place.insteadOf
                      ? this._t("ui.addWine.quickInstead", { label: place.insteadOf })
                      : place.reason}
                </span>
              </button>
            `
          : html`<div class="quick-none">${this._t("ui.addWine.quickNoSuggestion")}</div>`}
        ${this._error ? html`<div class="error-msg">${this._error}</div>` : nothing}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" ?disabled=${this._loading} @click=${this._quickRestart}>
          ${this._t("ui.addWine.back")}
        </button>
        <button class="btn btn-outline" ?disabled=${this._loading} @click=${() => this._goToStep("details")}>
          ${this._t("ui.addWine.quickAllDetails")}
        </button>
        <button
          class="btn ${place ? "btn-outline" : "btn-primary"}"
          ?disabled=${!d.name?.trim() || this._loading}
          @click=${() => this._goToStep("location")}
        >
          ${this._t("ui.addWine.quickOtherPlace")}
        </button>
      </div>
    `;
  }

  private _renderDetailsStep() {
    return html`
      <div class="dialog-body">
        ${this._renderIdentityFields()}

        <div class="form-row">
          <div class="form-group">
            <label>${this._t("ui.addWine.currentValueLabel")}</label>
            <input
              type="number"
              step="0.01"
              .value=${this._wineData.retail_price?.toString() || ""}
              @input=${(e: InputEvent) =>
                this._updateField("retail_price", parseFloat((e.target as HTMLInputElement).value) || null)}
            />
            ${this._renderVivinoPrice()}
          </div>
          <div class="form-group">
            <label>${this._t("ui.addWine.regionLabel")}</label>
            <input
              type="text"
              .value=${this._wineData.region || ""}
              @input=${(e: InputEvent) =>
                this._updateField("region", (e.target as HTMLInputElement).value)}
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${this._t("ui.addWine.countryLabel")}</label>
            <input
              type="text"
              .value=${this._wineData.country || ""}
              @input=${(e: InputEvent) =>
                this._updateField("country", (e.target as HTMLInputElement).value)}
            />
          </div>
          ${this._renderSizeField()}
        </div>

        <div class="form-group">
          <label>${varietyLabel(this._wineData.type, false, this.hass?.language)}</label>
          <input
            type="text"
            .value=${this._wineData.grape_variety || ""}
            @input=${(e: InputEvent) =>
              this._updateField("grape_variety", (e.target as HTMLInputElement).value)}
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${this._t("ui.wineDetail.alcoholLabel")}</label>
            <input
              type="text"
              placeholder="${this._t('ui.wineDetail.alcoholPlaceholder')}"
              .value=${this._wineData.alcohol || ""}
              @input=${(e: InputEvent) =>
                this._updateField("alcohol", (e.target as HTMLInputElement).value)}
            />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.servingTempLabel")}</label>
            <input
              type="text"
              placeholder="${this._t('ui.wineDetail.servingTempPlaceholder')}"
              .value=${this._wineData.serving_temp || ""}
              @input=${(e: InputEvent) =>
                this._updateField("serving_temp", (e.target as HTMLInputElement).value)}
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${this._t(this._wineData.gift ? "ui.wineDetail.receivedDateLabel" : "ui.addWine.purchaseDateLabel")}</label>
            <input
              type="date"
              .value=${this._wineData.purchase_date || ""}
              @input=${(e: InputEvent) =>
                this._updateField("purchase_date", (e.target as HTMLInputElement).value)}
            />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.drinkFromLabel")}</label>
            <input
              type="text"
              placeholder="${this._t('ui.wineDetail.drinkFromPlaceholder')}"
              .value=${this._drinkFrom()}
              @input=${(e: InputEvent) =>
                this._updateDrinkWindowPart("from", (e.target as HTMLInputElement).value)}
            />
          </div>
          <div class="form-group">
            <label>${this._t("ui.addWine.drinkByLabel")}</label>
            <input
              type="text"
              placeholder="${this._t('ui.addWine.drinkByPlaceholder')}"
              .value=${this._wineData.drink_by || ""}
              @input=${(e: InputEvent) =>
                this._updateDrinkWindowPart("by", (e.target as HTMLInputElement).value)}
            />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.peakWindowLabel")}</label>
            <input
              type="text"
              placeholder="${this._t('ui.wineDetail.peakWindowPlaceholder')}"
              .value=${this._wineData.peak_window || ""}
              @input=${(e: InputEvent) =>
                this._updateField("peak_window", (e.target as HTMLInputElement).value)}
            />
          </div>
        </div>

        <div class="form-group">
          <label>${this._t("ui.addWine.notesLabel")}</label>
          <textarea
            .value=${this._wineData.notes || ""}
            @input=${(e: InputEvent) =>
              this._updateField("notes", (e.target as HTMLTextAreaElement).value)}
          ></textarea>
        </div>

        <div class="rating-section">
          <div class="rating-label">${this._t("ui.addWine.myRatingLabel")}</div>
          <star-rating
            .value=${this._wineData.user_rating || 0}
            @rating-change=${(e: CustomEvent) =>
              this._updateField("user_rating", e.detail.value || null)}
          ></star-rating>
        </div>
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${() => (this._quick && this._wineData.name ? this._backToReview() : this._goToStep("scan"))}>
          ${this._t("ui.addWine.back")}
        </button>
        ${!this.buyListMode
          ? html`
              <button
                class="btn btn-primary"
                style="background: #e65100;"
                @click=${this._quickAddToBuyList}
                ?disabled=${!this._wineData.name || this._loading}
                title="${this._t('ui.addWine.buyListBtnTitle')}"
              >
                ${this._loading ? html`<span class="loading-spinner"></span>` : this._t("ui.addWine.buyListBtn")}
              </button>
            `
          : nothing}
        <button
          class="btn btn-primary"
          @click=${() => this._goToStep(this.buyListMode ? "confirm" : "location")}
          ?disabled=${!this._wineData.name}
        >
          ${this._t("ui.addWine.next")}
        </button>
      </div>
    `;
  }

  // Destinations deduced from where this bottle's relatives already sit. The
  // cellar has no declared zone rules, so its own layout is the only signal:
  // every suggestion says which bottles are already there and why they match.
  private _renderSuggestions() {
    const suggestions = suggestDestinations(this._wineData, this.wines, this.cabinets, 3, this.hass?.language, this.bottleSizes);
    if (!suggestions.length) return nothing;
    const current = containerOf(this._wineData as Wine);
    // The same-type fallback only appears alone, so one tier says it all.
    const byType = suggestions[0].tier === "same-type";

    const spaceText = (s: Suggestion) => {
      if (s.usage.full) return this._t("ui.addWine.fullUsage", { used: s.usage.used, capacity: s.usage.capacity });
      if (!Number.isFinite(s.usage.free)) return this._t("ui.addWine.room");
      return s.usage.free === 1 ? this._t("ui.addWine.oneFree") : this._t("ui.addWine.nFree", { n: s.usage.free });
    };

    return html`
      <div class="suggest-strip">
        <div class="suggest-title">
          ${byType ? this._t("ui.addWine.suggestedTitleByType") : this._t("ui.addWine.suggestedTitle")}
        </div>
        ${suggestions.map((s) => {
          const selected = !!current && sameContainer(current, s.container);
          return html`
            <button
              class="suggest-item ${s.usage.full ? "full" : ""} ${selected ? "selected" : ""}"
              ?disabled=${s.usage.full}
              @click=${() => this._applyContainer(s.container)}
            >
              <span class="suggest-where">${s.label}</span>
              <span class="suggest-why">${s.reason}</span>
              <span class="suggest-space ${s.usage.full || s.usage.free <= 1 ? "tight" : ""}">
                ${spaceText(s)}
              </span>
            </button>
            ${s.alternative
              ? html`
                  <div class="suggest-alt">
                    ${byType ? this._t("ui.addWine.noRoomPutIn") : this._t("ui.addWine.noRoomSplit")}
                    <button @click=${() => this._applyContainer(s.alternative!.container)}>
                      ${s.alternative.label}
                    </button>
                    (${s.alternative.free === 1 ? this._t("ui.addWine.oneFree") : this._t("ui.addWine.nFree", { n: s.alternative.free })})${this._t("ui.addWine.orFreeSlotFirst")}
                  </div>
                `
              : nothing}
          `;
        })}
      </div>
    `;
  }

  // The chosen rack drawn as a small map: tap a slot to put the bottle there,
  // or a bin/box/shelf row to use that zone. Rows run in the same order as on
  // the rack itself, and a short (staggered) row is centred the same way.
  private _renderSlotPicker(cabinet: Cabinet) {
    const { row: selRow, col: selCol, zone: selZone } = this._wineData;
    const zoneByRow = new Map((cabinet.storage_rows || []).map((sr) => [sr.row, sr]));
    const hasGrid = getRackSlots(cabinet).length > 0;
    const picked = !selZone && selRow != null && selCol != null;
    const gridFits = this._fits(cabinet);
    const next = selZone || picked || !gridFits ? null : nextOpenSlot(cabinet, this.wines);
    const depth = cabinet.depth || 1;

    const status = picked
      ? this._t("ui.addWine.slotSelected", { row: selRow! + 1, col: selCol! + 1 })
      : selZone
        ? this._zonePositionLabel(cabinet)
        : next
          ? this._t("ui.addWine.nextOpenSlotHint", { row: next.row + 1, col: next.col + 1 })
          : this._t(hasGrid && gridFits ? "ui.addWine.gridFull" : "ui.addWine.pickZoneOrSlot");

    const cell = (row: number, col: number) => {
      const usage = containerUsage(
        { cabinetId: cabinet.id, kind: "slot", zone: "", row, col }, cabinet, this.wines
      );
      const here = this.wines
        .filter((w) => w.cabinet_id === cabinet.id && !w.zone && w.row === row && w.col === col)
        .sort((a, b) => (a.depth || 0) - (b.depth || 0));
      const type = here[0]?.type as WineType | undefined;
      const selected = picked && selRow === row && selCol === col;
      const isNext = !!next && next.row === row && next.col === col;
      const label = here.length
        ? this._t("ui.addWine.slotUsed", {
            row: row + 1, col: col + 1, used: usage.used, depth,
            names: here.map((w) => w.name).join(", "),
          })
        : this._t("ui.addWine.slotFree", { row: row + 1, col: col + 1 });
      const color = type ? WINE_TYPE_COLORS[type] || WINE_TYPE_COLORS.red : "";
      const ink = type ? WINE_TYPE_INK[type] || WINE_TYPE_INK.red : "";
      return html`
        <button
          type="button"
          class="slot-cell ${gridFits ? "" : "refused"} ${here.length ? "filled" : ""} ${selected ? "selected" : ""} ${isNext ? "next" : ""}"
          style=${color ? `--slot-color:${color};--slot-ink:${ink}` : ""}
          ?disabled=${usage.full || !gridFits}
          aria-pressed=${selected ? "true" : "false"}
          aria-label=${label}
          title=${gridFits ? label : `${label} — ${this._t("ui.bottleSizes.noPlace")}`}
          @click=${() => {
            this._error = "";
            this._wineData = { ...this._wineData, row, col, zone: "", depth: usage.nextDepth };
          }}
        >${selected ? "✓" : depth > 1 && usage.used ? `${usage.used}/${depth}` : ""}</button>
      `;
    };

    return html`
      <div class="slot-picker" role="group" aria-label=${this._t("ui.addWine.slotGridLabel", { cabinet: cabinet.name })}>
        <div class="slot-rows" style="--slot-cols:${cabinet.cols}">
          ${Array.from({ length: cabinet.rows }, (_, row) => {
            const sr = zoneByRow.get(row);
            if (sr && (sr.type === "shelf" || sr.type === "stepped")) return this._renderShelfPicker(cabinet, sr);
            if (sr) {
              const usage = this._zoneUsage(sr);
              const fits = this._fits(cabinet, `storage-${sr.row}`);
              const selected = selZone === `storage-${sr.row}`;
              return html`
                <button
                  type="button"
                  class="slot-zone ${fits ? "" : "refused"} ${selected ? "selected" : ""}"
                  ?disabled=${(usage.full || !fits) && !selected}
                  aria-pressed=${selected ? "true" : "false"}
                  title=${!fits ? this._t("ui.bottleSizes.noPlace") : usage.full ? this._t("ui.addWine.fullTitle") : ""}
                  @click=${() => this._selectZone(sr)}
                >
                  ${selected ? "✓ " : ""}${this._zoneShortLabel(sr)}
                  <span class="slot-zone-count">${usage.used}/${usage.capacity}</span>
                </button>
              `;
            }
            return html`
              <div class="slot-row">
                ${Array.from({ length: rowSlotCount(cabinet, row) }, (_, col) => cell(row, col))}
              </div>
            `;
          })}
        </div>
      </div>
      ${status ? html`<div class="slot-status" role="status">${status}</div>` : nothing}
    `;
  }

  // A shelf or staggered zone, slot by slot: unlike a bin, every position is a
  // real place. Boards run bottom to top, as on the rack.
  private _renderShelfPicker(cabinet: Cabinet, sr: StorageRow) {
    const zone = `storage-${sr.row}`;
    const usage = this._zoneUsage(sr);
    const label = this._zoneShortLabel(sr);
    const fits = this._fits(cabinet, zone);
    const byDepth = new Map(
      this.wines
        .filter((w) => w.cabinet_id === cabinet.id && w.zone === zone)
        .map((w) => [w.depth || 0, w])
    );

    // Each board as a list of { depth, small }, drawn left to right.
    let boards: { depth: number; small: boolean }[][];
    if (sr.type === "shelf") {
      const groups = getShelfSlotGroups(sr.shelf_levels);
      boards = (sr.shelf_levels || []).map((_, level) => {
        const front = groups.find((g) => g.level === level && g.lane === "front");
        const back = groups.find((g) => g.level === level && g.lane === "back");
        return interleaveShelfLanes(front, back, level).map(({ lane, index }) => ({
          depth: (lane === "front" ? front! : back!).start + index,
          small: lane === "back",
        }));
      });
    } else {
      boards = getSteppedSlotGroups(sr.stepped_levels).map((g) =>
        Array.from({ length: g.size }, (_, i) => ({ depth: g.start + i, small: false })));
    }
    // One slot size for the whole zone, set by its widest board; a back slot
    // is drawn narrower, like its smaller dot on the rack.
    const units = Math.max(1, ...boards.map((b) => b.reduce((sum, s) => sum + (s.small ? 0.75 : 1), 0)));
    const items = Math.max(1, ...boards.map((b) => b.length));

    const cell = ({ depth, small }: { depth: number; small: boolean }) => {
      const wine = byDepth.get(depth);
      const selected = this._wineData.zone === zone && (this._wineData.depth || 0) === depth;
      const where = this._zoneSlotLabel(sr, depth);
      const title = wine ? `${where} — ${wine.name}` : where;
      const color = wine ? WINE_TYPE_COLORS[wine.type] || WINE_TYPE_COLORS.red : "";
      return html`
        <button
          type="button"
          class="slot-cell ${fits ? "" : "refused"} ${small ? "back" : ""} ${wine ? "filled" : ""} ${selected ? "selected" : ""}"
          style=${color ? `--slot-color:${color}` : ""}
          ?disabled=${!!wine || !fits}
          aria-pressed=${selected ? "true" : "false"}
          aria-label=${title}
          title=${fits ? title : `${title} — ${this._t("ui.bottleSizes.noPlace")}`}
          @click=${() => {
            this._error = "";
            this._wineData = { ...this._wineData, zone, row: null, col: null, depth };
          }}
        >${selected ? "✓" : ""}</button>
      `;
    };

    return html`
      <div class="slot-shelf" role="group" aria-label=${label}>
        <div class="slot-shelf-label">
          <span>${label}</span>
          <span class="slot-zone-count">${usage.used}/${usage.capacity}</span>
        </div>
        <div class="slot-boards" style="--slot-units:${units};--slot-items:${items}">
          ${boards.filter((b) => b.length).reverse().map((b) => html`<div class="slot-row">${b.map(cell)}</div>`)}
        </div>
      </div>
    `;
  }

  // "Shelf · Front, slot 3" — where one position of a shelf or staggered zone is.
  private _zoneSlotLabel(sr: StorageRow, depth: number): string {
    const has = (g: { start: number; size: number }) => depth >= g.start && depth < g.start + g.size;
    if (sr.type === "shelf") {
      const groups = getShelfSlotGroups(sr.shelf_levels);
      const g = groups.find(has);
      if (g) {
        const header = this._t("ui.card.shelfGroupHeader", {
          n: g.level + 1,
          lane: this._t(g.lane === "front" ? "ui.card.shelfFront" : "ui.card.shelfBack"),
        });
        return `${header} · ${this._t("ui.addWine.zoneSlot", { n: depth - g.start + 1 })}`;
      }
    } else if (sr.type === "stepped") {
      const g = getSteppedSlotGroups(sr.stepped_levels).find(has);
      if (g) {
        return `${this._t("ui.card.steppedGroupHeader", { n: g.level + 1 })} · ${this._t("ui.addWine.zoneSlot", { n: depth - g.start + 1 })}`;
      }
    }
    return "";
  }

  // The chosen zone in words, down to the slot where the zone has slots.
  private _zonePositionLabel(cabinet: Cabinet | undefined): string {
    const sr = storageRowFor(cabinet, this._wineData.zone || "");
    if (!sr) return "";
    return [this._zoneShortLabel(sr), this._zoneSlotLabel(sr, this._wineData.depth || 0)].filter(Boolean).join(" · ");
  }

  private _zoneShortLabel(sr: StorageRow): string {
    if (sr.name) return sr.name;
    if (sr.type === "box") return this._t("ui.addWine.boxShort");
    if (sr.type === "shelf") return this._t("ui.addWine.shelfShort");
    return this._t(sr.type === "stepped" ? "storageRowType.stepped" : "storageRowType.bulk");
  }

  private _renderLocationStep() {
    const selectedCabinet = this.cabinets.find((c) => c.id === this._wineData.cabinet_id);

    return html`
      <div class="dialog-body">
        <div style="font-weight: 500; margin-bottom: 8px">${this._t("ui.addWine.chooseLocation")}</div>
        <div style="font-size: 0.85em; color: var(--wc-text-secondary); margin-bottom: 12px">
          ${this._t("ui.addWine.selectCabinetHint")}
        </div>

        ${this._renderSuggestions()}

        <div class="location-grid">
          ${this.cabinets.map(
            (cab) => html`
              <div
                class="location-cabinet ${this._wineData.cabinet_id === cab.id ? "selected" : ""} ${this._fitsSomewhere(cab) ? "" : "refused"}"
                title=${this._fitsSomewhere(cab) ? "" : this._t("ui.bottleSizes.noPlace")}
                @click=${() => {
                  if (!this._fitsSomewhere(cab)) return;
                  this._error = "";
                  this._wineData = { ...this._wineData, cabinet_id: cab.id, row: null, col: null, zone: "" };
                }}
              >
                <div class="cab-name">${cab.name}</div>
                <div class="cab-info">${isStaggered(cab) || cab.storage_rows?.length
                  ? this._t("ui.addWine.slotsTotal", {
                      n: getRackSlots(cab).length * (cab.depth || 1)
                        + (cab.storage_rows || []).reduce((sum, sr) => sum + zoneCapacity(sr), 0),
                    })
                  : this._t("ui.addWine.slotsCount", { rows: cab.rows, cols: cab.cols })}</div>
              </div>
            `
          )}
        </div>

        ${selectedCabinet ? this._renderSlotPicker(selectedCabinet) : nothing}
        ${this._error ? html`<div class="error-msg">${this._error}</div>` : nothing}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${() => (this._quick ? this._backToReview() : this._goToStep("details"))}>
          ${this._t("ui.addWine.back")}
        </button>
        <button class="btn btn-primary" @click=${() => this._onLocationNext()}>
          ${this._t("ui.addWine.next")}
        </button>
      </div>
    `;
  }

  private _onLocationNext() {
    let d = this._wineData;
    const cabinet = this.cabinets.find((c) => c.id === d.cabinet_id);
    const blank = (v: number | null | undefined) => v == null || isNaN(v);

    const placed = !!d.zone || !blank(d.row);
    if (cabinet && !this._fits(cabinet, d.zone)) {
      // Nothing tapped yet, and another part of the rack takes this size.
      this._error = this._t(!placed && this._fitsSomewhere(cabinet) ? "ui.addWine.pickZoneOrSlot" : "ui.bottleSizes.noPlace");
      return;
    }

    // Rack picked but no position given: take the next open grid slot,
    // since the user has no way to see from here which ones are free.
    if (cabinet && !d.zone && blank(d.row) && blank(d.col)) {
      const slot = nextOpenSlot(cabinet, this.wines);
      if (!slot) {
        this._error = this._t("ui.addWine.gridFull");
        return;
      }
      d = { ...d, row: slot.row, col: slot.col };
      this._wineData = d;
    }

    // A cabinet with no zone and no complete row/col is a wine with no
    // findable position — it silently vanishes (assigned to the cabinet,
    // but rendered nowhere). Catch that here instead of at save time.
    if (d.cabinet_id && !d.zone && (blank(d.row) || blank(d.col))) {
      this._error = this._t("ui.addWine.pickZoneOrSlot");
      return;
    }

    if (cabinet && !d.zone && d.row != null && d.col != null) {
      if (d.row < 0 || d.row >= cabinet.rows || d.col < 0 || d.col >= rowSlotCount(cabinet, d.row)) {
        this._error = d.row >= 0 && d.row < cabinet.rows && rowSlotCount(cabinet, d.row) < cabinet.cols
          ? this._t("ui.addWine.slotOutsideRow", { cabinet: cabinet.name, row: d.row + 1, n: rowSlotCount(cabinet, d.row) })
          : this._t("ui.addWine.slotOutside", { cabinet: cabinet.name, rows: cabinet.rows, cols: cabinet.cols });
        return;
      }
      const isStorageRow = (cabinet.storage_rows || []).some((sr) => sr.row === d.row);
      if (isStorageRow) {
        this._error = this._t("ui.addWine.rowIsBinOrBox");
        return;
      }
      // Stack behind whatever is already in the slot, up to the rack's depth,
      // instead of landing on top of another bottle at depth 0.
      const occupied = new Set(
        this.wines
          .filter((w) => w.cabinet_id === d.cabinet_id && w.row === d.row && w.col === d.col)
          .map((w) => w.depth || 0)
      );
      const rackDepth = cabinet.depth || 1;
      let depth = 0;
      while (occupied.has(depth)) depth++;
      if (depth >= rackDepth) {
        this._error = this._t("ui.addWine.slotFull", { row: d.row + 1, col: d.col + 1, used: occupied.size, depth: rackDepth });
        return;
      }
      this._wineData = { ...this._wineData, depth };
    }

    this._error = "";
    this._goToStep("confirm");
  }

  private _renderQuantityStepper(max: number) {
    return html`
      <div class="qty-row">
        <span class="qty-label">${this._t("ui.addWine.bottlesLabel")}</span>
        <div class="qty-stepper">
          <button
            class="qty-btn"
            ?disabled=${this._quantity <= 1}
            @click=${() => this._setQuantity(this._quantity - 1)}
          >−</button>
          <input
            class="qty-input"
            type="number"
            min="1"
            max=${max}
            .value=${String(this._quantity)}
            @change=${(e: Event) =>
              this._setQuantity(Number((e.target as HTMLInputElement).value))}
          />
          <button
            class="qty-btn"
            ?disabled=${this._quantity >= max}
            @click=${() => this._setQuantity(this._quantity + 1)}
          >+</button>
        </div>
      </div>
    `;
  }

  private _renderQuantityPicker() {
    const available = this._availableSlots();
    const max = available === null ? 99 : Math.max(1, Math.min(99, available));
    const destination = this._wineData.cabinet_id
      ? this._planSlots(this._quantity)
      : null;

    return html`
      ${this._renderQuantityStepper(max)}
      <div class="qty-hint">
        ${available === null
          ? this._t("ui.addWine.identicalUnassigned")
          : available === 0
            ? this._t("ui.addWine.destinationFull")
            : html`${this._t("ui.addWine.slotsFreeHere", { n: available, plural: available > 1 ? "s" : "" })}
              ${destination && destination.length > 1
                ? this._t("ui.addWine.consecutiveSlots", { n: destination.length })
                : ""}`}
      </div>
    `;
  }

  private _renderConfirmStep() {
    const cabinetName =
      this.cabinets.find((c) => c.id === this._wineData.cabinet_id)?.name ||
      this._t("wineLocation.unassigned");
    const zoneCabinet = this.cabinets.find((c) => c.id === this._wineData.cabinet_id);
    const zoneRow = this._wineData.zone
      ? zoneCabinet?.storage_rows.find((sr) => `storage-${sr.row}` === this._wineData.zone)
      : undefined;
    const posLabel = zoneRow
      ? this._zonePositionLabel(zoneCabinet)
      : this._wineData.row != null && this._wineData.col != null
        ? this._t("ui.addWine.posRowCol", { row: (this._wineData.row ?? 0) + 1, col: (this._wineData.col ?? 0) + 1 })
        : this._t("ui.addWine.notSpecified");

    return html`
      <div class="dialog-body">
        <div style="font-weight: 500; margin-bottom: 12px">${this._t("ui.addWine.confirmAndAdd")}</div>

        <div class="confirm-summary">
          <div class="summary-row">
            <span class="summary-label">${this._t("ui.addWine.nameLabel")}</span>
            <span class="summary-value">${this._wineData.name}</span>
          </div>
          ${this._wineData.winery
            ? html`
                <div class="summary-row">
                  <span class="summary-label">${producerLabel(this._wineData.type, this.hass?.language)}</span>
                  <span class="summary-value">${this._wineData.winery}</span>
                </div>
              `
            : nothing}
          ${this._wineData.vintage
            ? html`
                <div class="summary-row">
                  <span class="summary-label">${this._t("ui.addWine.vintageLabel")}</span>
                  <span class="summary-value">${this._wineData.vintage}</span>
                </div>
              `
            : nothing}
          <div class="summary-row">
            <span class="summary-label">${this._t("ui.addWine.typeLabel")}</span>
            <span class="summary-value">
              ${getWineTypeLabels(this.hass?.language)[(this._wineData.type as WineType) || "red"]}
            </span>
          </div>
          ${this.bottleSizes.enabled
            ? html`
                <div class="summary-row">
                  <span class="summary-label">${this._t("ui.bottleSizes.fieldLabel")}</span>
                  <span class="summary-value">
                    ${sizeLabel(findSize(this.bottleSizes, this._wineData.bottle_size), this.bottleSizes, this.hass?.language)}
                  </span>
                </div>
              `
            : nothing}
          ${this.buyListMode
            ? nothing
            : html`
                <div class="summary-row">
                  <span class="summary-label">${this._t("ui.addWine.cabinetLabel")}</span>
                  <span class="summary-value">${cabinetName}</span>
                </div>
                <div class="summary-row">
                  <span class="summary-label">${this._t("ui.addWine.positionLabel")}</span>
                  <span class="summary-value">${posLabel}</span>
                </div>
              `}
          ${this._wineData.user_rating
            ? html`
                <div class="summary-row">
                  <span class="summary-label">${this._t("ui.addWine.myRatingLabel")}</span>
                  <span class="summary-value">${this._wineData.user_rating}/5</span>
                </div>
              `
            : nothing}
        </div>

        ${this.buyListMode ? nothing : this._renderQuantityPicker()}

        ${this._error
          ? html`<div class="error-msg">${this._error}</div>`
          : nothing}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${() => this._goToStep(this.buyListMode ? "details" : "location")}>
          ${this._t("ui.addWine.back")}
        </button>
        <button class="btn btn-primary" @click=${this._addWine}>
          ${this._loading
            ? html`<span class="loading-spinner"></span>${this._addProgress && this._quantity > 1
                ? html` ${this._addProgress}/${this._quantity}`
                : nothing}`
            : this.buyListMode
              ? this._t("ui.addWine.titleBuyList")
              : this._quantity > 1
                ? this._t("ui.addWine.addNBottles", { n: this._quantity })
                : this._t("ui.addWine.title")}
        </button>
      </div>
    `;
  }

  render() {
    if (!this.open) return nothing;

    return html`
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
          ${dialogClose(this._close, this._t('ui.common.close'))}
          <div class="dialog-header">${this.buyListMode ? this._t("ui.addWine.titleBuyList") : this._t("ui.addWine.title")}</div>
          ${this._renderStepIndicator()}
          ${this._step === "scan" ? this._renderScanStep() : nothing}
          ${this._step === "review" ? this._renderReviewStep() : nothing}
          ${this._step === "details" ? this._renderDetailsStep() : nothing}
          ${this._step === "location" ? this._renderLocationStep() : nothing}
          ${this._step === "confirm" ? this._renderConfirmStep() : nothing}
        </div>
      </div>
    `;
  }
}
