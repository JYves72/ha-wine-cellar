# Cork Dork — Wine Cellar Tracker for Home Assistant

A custom Home Assistant integration for managing your wine collection. Track bottles by location in interactive rack grids, scan labels and wine lists with AI, get Vivino ratings and pricing, drag-and-drop bottles between slots, browse and export your full inventory, and visualize your cellar with a feature-rich Lovelace card.

[![Marketplace / HACS](https://img.shields.io/badge/Marketplace%20%2F%20HACS-Custom%20repository-41BDF5.svg)](#installation)

*This repository is a fork of [ionflarelabs/ha-wine-cellar](https://github.com/ionflarelabs/ha-wine-cellar). Install it from the address given under [Installation](#installation) to get the features described here.*

![Wine Cellar Rack View](docs/screenshot-rack-view.png)

![Wine Detail Dialog](docs/screenshot-wine-detail.png)

*The screenshots show an example cellar: prices and places are illustrative, the bottle photos are the maintainer's own, and ratings and taste profiles come from [Vivino](https://www.vivino.com).*

## Features

### Visual Cellar Management
- **Interactive Cabinet Grid** — Color-coded bottles by type (red, white, rosé, sparkling, dessert, whisky, spirit, cider) with thumbnail images, scalable disposition badges (Drink/Hold/Past Peak), and Vivino ratings
- **Vintage on the Bottles** — Off by default, enabled with a checkbox in the ⚙️ settings, for everyone using the card. Every bottle then carries its vintage (*NV* without one) under its maturity badge, in every rack type, and a wine box shows the vintage or range of its bottles
- **Deep Rack Support** — Racks can be 1-6 bottles deep; click any deep cell to open the depth side panel showing every bottle stacked front-to-back
- **Depth Side Panel** — Slide-out panel reveals all bottles in a deep cell, click any wine for its detail or tap an empty slot to add a bottle at that specific depth
- **Visual Rack Editor** — Create and edit racks with a live preview and stepper controls for rows, columns and depth. Racks can be any size up to 50×50 (type the number or use the steppers); wide ones scroll sideways. **Position on the card** puts a rack on a new line or gives it a full-width line of its own, and `cabinets_per_row: 3` on the card fixes the number of racks per line (phones always show one).
- **Pick the Slot on a Map** — When adding a bottle, tap its slot on a small map of the rack: classic grids, staggered racks, front/back shelves and staggered stacks. Bulk bins and wine boxes are picked as a whole.
- **Drag & Drop** — Rearrange bottles by dragging on desktop; long-press to move on mobile
- **Move & Swap** — Move button in wine detail or long-press on mobile; bottles swap automatically if the target cell is occupied
- **Copy & Paste** — Duplicate wines across your cellar for multi-bottle purchases
- **Search & Filter** — Filter by wine type or search by name, winery, region, or grape variety
- **Drinking Status** — *Drink now / Hold / Past peak / Drink this year / At peak* chips under the search bar filter the main view; on the racks the status can be shown as a letter badge, a text label, a coloured ring, or hidden
- **Filters on the Racks** — The type, drinking and food filters keep the racks on screen and dim the other bottles; a dashed frame marks a slot whose match lies behind its front bottle. Each choice shows how many bottles it gives, and the same bottles are listed underneath. Typing a search shows the list alone
- **Tidy-up Suggestions** — The card points out arrangement issues and proposes moves, applied only when you tick them
- **Interface Languages** — The card and the integration's settings are available in English, French, German, Dutch and Danish, and follow your Home Assistant language; set `language:` on a card to pick another one
- **Statistics Dashboard** — Total bottles, capacity, available slots, total cellar value, and gain/loss at a glance
- **Responsive Design** — Optimized layouts for phone, tablet, and desktop with full dark mode support

![Depth Side Panel](docs/screenshot-depth-panel.png)

### Bottle Sizes

- **Optional** — Off by default, enabled with a checkbox in the ⚙️ settings (Vivino/AI). Until then nothing changes, and every bottle counts as a standard 75 cl one
- **Sizes to choose from** — Pick the ones you own, from quarter bottle to Nebuchadnezzar (half bottle, 75 cl and magnum to start with). Each has a name and a quantity you can change, and you can add your own
- **Unit by country** — Volumes show in cl, ml or litres depending on Home Assistant's country, or in the unit you choose (fl oz too). From one litre up they read in litres: *Magnum 1.5 L*
- **Sizes a zone accepts** — In Manage Racks, tick the sizes each part of a rack takes. A bottle that does not fit is refused when adding, moving, swapping or pasting, and is no longer suggested there. Bottles already in place stay where they are
- **Read from the label** — When you add a bottle from a label photo and the volume is printed on it, the AI fills the size in. It never guesses from the bottle's shape; the volume is often on the back label
- **Prices** — Vivino's prices and the AI's estimates are for 75 cl; the current value of another size is worked out from them (a half bottle counts 0.6 times the price, a magnum 2.2 times). The wine sheet says which size the value is for. Identical wines share their details, not their size or their price

### Whisky, Spirits and Cider

- **Whisky Type** — Off by default, enabled with its checkbox in the Vivino/AI settings. Bottles can then be typed as *Whisky* alongside the five wine types, with their own colour, filter chip and inventory count. A whisky reuses the wine fields: the *Winery* field becomes *Distillery*, *Grape Variety* becomes *Cask* (maturation info), and *Vintage* is the distillation year if the bottle has one.
- **Spirit Type** — Comes with the same checkbox, for rum, gin, cognac, tequila and the like. *Winery* becomes *Distillery* and *Grape Variety* becomes *Style* (e.g. "Agricole Rum"). It is the type name the original integration uses for all its spirits, so those bottles import as they are.
- **AI, not Vivino** — Vivino has no whisky or spirit data, so Vivino lookups and batch refreshes skip these bottles. Label recognition and the AI analysis handle whisky labels with their own rules: always *Drink Now* (whisky does not age in the bottle), no drink window, no wine-critic scores, but a tasting description and a price estimate as usual.
- **Cider Type** — Off by default, enabled with its own checkbox in the Vivino/AI settings. A cider reuses the wine fields: *Winery* becomes *Cider house*, *Grape Variety* becomes *Apples*, *Vintage* is the harvest year. Unlike whisky, Vivino does list ciders, so lookups, ratings and refreshes work as for wine; the AI analysis uses its own cider rules (mostly *Drink Now*, chilled serving range, no wine-critic scores).

### Storage Zone Types
- **Bulk Bins** — Open storage for loosely grouped bottles (e.g., daily drinkers, pending sort). Each bottle shows its label photo; configurable capacity.
- **Wine Boxes** — Multi-box rows with configurable box sizes (e.g., [6, 12, 3]). CSS-drawn box shapes with wine count displayed inside each box (e.g., "2/6") and pack size labels.
- **Zone Side Panel** — Click any storage zone container to open a slide-out panel (same UX as the depth panel) showing all wines in that zone with add/remove capability.
- **Shelves and Staggered Shelves** — Shelf zones with front and back lanes, and staggered ("quinconce") stacks where each row nests into the one below
- **Rack Styles** — A rack is a classic grid, a staggered shelf, a front/back shelf, a bulk bin or a wine box, with an optional second zone above or below it (not for a rack that is itself a bulk bin or wine boxes)
- **Staggered (Honeycomb) Racks** — Each slot row can hold fewer bottles than the rack is wide; shorter rows are drawn offset by half a slot, like a diamond/honeycomb rack where bottles rest in the gaps of the row below. One click on **Staggered rows** alternates full and one-short rows (e.g. 3/2/3/2), or set each row's count with its own stepper.

<img src="docs/screenshot-staggered-rack.png" alt="Staggered honeycomb rack" width="420">

### Temperature, Humidity and Serving Advice
- **Rack Sensors** — Give each rack a temperature and humidity sensor (or type the readings in by hand); they are shown on the rack's title line
- **Serving Advice** — With a room temperature sensor set in the integration's options, a bottle's sheet says whether it is ready to serve, how long before serving to take it out, or to chill it briefly

### Inventory Browser & Wine History
- **Full Inventory Dialog** — Browse, search, sort, and export your entire cellar collection from the 📦 Inventory button
- **Wine History** — Track removed bottles with reason (Drank, Gifted, Sold, Broken, Spoiled, Other). Switch between Inventory and History tabs to see your consumption log sorted by date.
- **Drink & Tasting Log** — The 🍷 Drink button archives a bottle with your own rating, notes and a "Buy again" tick that puts it on the Buy List. Ratings and notes can be edited later from History, which can also show buy-again wines only. **Delete permanently** removes a bottle (or a History entry) without archiving it.
- **Pairings Finder** — The 🍽️ Pairings button asks what you are eating and lists the wines that go with it
- **Multi-Field Search** — Search across name, winery, region, country, grape variety, vintage, barcode, notes, and description
- **Sort Options** — Sort by name, winery, vintage, type, rating, your own rating, price, drink-by date, urgency, purchase date, date added, or cabinet location (ascending/descending)
- **Type Filter Chips** — Quick-filter by type (All / Red / White / Rosé / Sparkling / Dessert, plus Whisky, Spirit and Cider when enabled)
- **Detailed Filters** — Narrow by country, grape, cabinet, food pairing, minimum rating, maximum price, and vintage range. Food pairings are grouped into categories in French and English; other languages list them as written.
- **Presets** — One-tap views for the questions actually worth asking: Drink this year, Past peak, Not rated, Missing data, No purchase price, Added recently
- **Edit Several Bottles** — Tick bottles in the inventory, then **Edit details** sets the purchase price, the gift flag or the date purchased/received on all of them at once
- **Gifts** — A 🎁 Gift box beside the purchase price marks a bottle you were given: no purchase price, and the date reads "Received"
- **Summary Stats** — Total bottles, estimated collection value, and type breakdown with colored indicators
- **Disposition Search** — Search by "Drink", "Hold", or "Past Peak" to filter by disposition; also searches drink window field
- **CSV Export** — Download your filtered/sorted inventory as a date-stamped CSV file with 28 data columns (including Gift and Size)
- **Server Backup** — Save timestamped backups to the HA server (config/wine_cellar_backups/) with one click
- **Server Restore** — Browse and restore from any previous server backup with a date/size picker
- **Download/Upload** — Download the full cellar as JSON or upload a JSON backup to restore
- **CSV Import** — Import wines from a CSV or TSV file: a Cork Dork export, a [CellarTracker](https://www.cellartracker.com) export (Inventory, Bottles or Available) or any spreadsheet with a *Name* column. CellarTracker scores, drinking windows, prices, purchase dates and notes come along, one record per bottle; bottles already drunk are skipped
- **Click to Detail** — Tap any wine in the inventory to open the full detail dialog with edit, move, and action capabilities

<img src="docs/screenshot-inventory-bulk-select.png" alt="Inventory filtered on No purchase price, with bottles ticked" width="480"> <img src="docs/screenshot-inventory-bulk-edit.png" alt="Edit details form for the selected bottles" width="360">

### Unassigned Wines
- **Unassigned Tab** — When wines exist that are not assigned to any rack (e.g., after rack deletion), an orange "Unassigned" tab appears automatically
- **Always Visible** — Unassigned wines also appear at the bottom of the "All Sections" view so they are never hidden
- **Easy Reassignment** — Tap any unassigned wine to open its detail, then use Move to place it in a rack
- **Press and Hold to Place** — On a touch screen, hold an unassigned wine, then tap a slot or a bin (with a mouse, drag it)
- **Suggested Place** — The first ten unassigned wines each show where they could go and why; one button puts the bottle there. No AI is used
- **Placement Preferences** — In a rack's settings, choose which wine types it is for, and whether it holds bottles to drink soon or to keep. Suggested places follow them; you can still put any bottle anywhere
- **AI Placement Plan** — With an AI configured, one button plans all unassigned bottles (up to 40) in a single AI call. Untick what you do not want, apply, and undo while the window is open

### Buy List
- **Wine Wishlist** — Save wines you want to purchase with full detail tracking (ratings, pricing, tasting notes)
- **Quick Add** — Add wines to the buy list from the wine list scanner or the Add Wine dialog
- **Move to Cellar** — One-tap to move a buy list wine into a specific rack position
- **Full Detail View** — Tap any buy list item to see its complete detail with Vivino refresh, AI scan, and tasting notes

![Buy List](docs/screenshot-buy-list.png)

### AI-Powered Wine Intelligence
- **Your Provider** — Google Gemini, or any OpenAI-compatible service
- **Your Currency and Language** — AI and Vivino texts and prices follow Home Assistant's own currency and language by default; any ISO 4217 currency and some 60 languages can be picked in the settings
- **Price Lock** — Lock a bottle's current value so AI and Vivino scans never change it
- **One-Scan Label Recognition** — Snap a photo of a wine label and Google Gemini identifies the wine and provides a full sommelier assessment in one call: name, winery, vintage, type, region, grape variety, disposition, drink window, tasting description, estimated price, and critic rating estimates (Wine Spectator, Robert Parker, James Dunnuck, Antonio Galloni)
- **AI Batch Scan** — One-click full AI analysis on your entire cellar: disposition, drink windows, descriptions, pricing, and ratings for every bottle
- **Wine List / Receipt Scanner** — Photograph a restaurant wine list or store receipt and get every wine extracted with AI-powered analysis in a single call: critic scores, disposition, drink window, description, retail price estimates, and markup percentages. Highlights best-value picks and lets you add any wine to your cellar or buy list with one tap. Shows "IN CELLAR" badge and your personal score when a scanned wine matches one already in your collection. Optionally enrich with Vivino ratings and images. Supports long lists (up to 3 minute timeout).
- **Gemini Price Fallback** — When Vivino has no pricing data, Gemini AI provides estimated retail prices as a fallback for single wine refresh and batch scans
- **Prices and Date Filled In** — Adding a bottle starts with today as its purchase date and, when Vivino currently sells that vintage in your currency, its price as purchase price and current value. If only another vintage is for sale, its price is shown with a button to use it. Everything stays editable
- **Sparkling Wines Without a Vintage** — A non-vintage Champagne or sparkling wine is treated as ready to drink when it is sold, instead of being given a recent vintage and a distant drinking window
- **Auto-Enrich on Add** — When you add a wine, Vivino data (rating, price, description, food pairings) is automatically fetched in the background

### Dashboard Tiles
- **Section Card** — Put a single rack on any dashboard as its own tile with `custom:wine-cellar-section-card` (or pick **Cork Dork — Section** in the card picker and choose the section). It shows that rack's grid, sensor reading and bottle count; tap a bottle for its details, tap a free slot to add a bottle there. It stays in sync with the full card; moving and copying bottles stay in the full card.

  ```yaml
  type: custom:wine-cellar-section-card
  section: Kitchen        # rack name or id
  title: Wine fridge      # optional
  show_header: true       # optional, bottle count line
  language: de            # optional, defaults to your Home Assistant language
  ```
- **Pairings shortcut** — Give the main card `pairings_hash: "#winepairing"` and it opens the Pairings finder whenever the page's address ends with that hash, so a dashboard button (for example a Bubble Card pop-up) can jump straight to "what are you eating?".

### Vivino Integration
- **Cellar Connection** — Connect your Vivino cellar by signing in with your Vivino email and password, or by pasting your cellar URL and session cookie (see **[docs/vivino-import.md](docs/vivino-import.md)**). One tap on the card's button then brings in every bottle you own (with ratings, images, region, grape data, and your personal star ratings/notes) as unassigned wines. Purchase dates and prices kept in Vivino fill the empty fields of your bottles. Bottle counts are respected and already-imported bottles are never duplicated.
- **Vivino Mode: Import or Synchronize** — Chosen in the integration's options. **Import** (the default) is a one-way mirror: Vivino is the source of truth and Cork Dork follows it; nothing is ever written to your Vivino account. **Synchronize** is a two-way reconcile: bottles you add or drink in Cork Dork are pushed back to your Vivino cellar as cellar events (visible and undoable in Vivino's history), guarded so a bad fetch can't wipe Cork Dork and corrupt local data can't wipe Vivino. The card's button reflects the mode — ⬇️ Vivino Import or 🔄 Vivino Sync.
- **You Pick the Bottle** — When Vivino loses a bottle and the choice of which physical bottle to remove is obvious (the wine is gone entirely, or unplaced bottles cover it), Cork Dork handles it and the sync toast reports the count. When a placed bottle would have to go and there are several to choose from, nothing is deleted: the card shows a panel, selecting the wine rings every candidate bottle in your racks in orange, and you click the bottle that is actually gone and confirm. Removed bottles are archived to history either way.
- **Conflicts Are Yours to Settle** — If both sides changed the same wine between syncs (say a bottle drunk on Vivino while one was added in Cork Dork), the sync changes nothing and the card shows the conflict. Selecting it rings all of your local bottles for review; after correcting anything that's off, one confirmed click declares Cork Dork's count the truth and updates Vivino to match.
- **Auto Sync** — Optionally sync the cellar automatically twice a day. When the sign-in or session cookie expires, a notification asks you to renew it.
- **Sync Service & Sensor** — `wine_cellar.sync_vivino` service for automations plus a `Cork Dork Vivino Cellar` sensor reporting the last sync
- **Vivino Batch Scan** — Refresh all wines from Vivino in one click: ratings, review counts, market pricing, descriptions, food pairings, alcohol content, and grape variety. Falls back to Gemini AI pricing when Vivino has no price.
- **Individual Vivino Refresh** — Update any single wine's Vivino data from the detail dialog
- **Vivino Profile** — For wines linked to Vivino, the wine sheet also shows what the Vivino app shows on the wine's page: the **wine style**, the **taste profile** (light↔bold, smooth↔tannic, dry↔sweet, soft↔acidic, gentle↔fizzy), the **main flavours**, and any **awards and critic scores**, in your metadata language. Fetched on refresh (single or batch), when a bottle is added, and in the background after a Vivino account sync.
- **Choose the Vivino Page** — Paste a Vivino page address to link a bottle to it, mark an automatic match as *Not the right wine*, or remove the link
- **Your Photo Stays Yours** — Refuse Vivino's photo for one wine, or always keep your own. Replace or delete a photo straight from the wine's sheet, and tap it to enlarge it
- **Wine Search** — Search Vivino by name to find and add wines without a barcode
- **Wine List Vivino Enrichment** — After scanning a wine list, optionally click "Get Vivino Scores" to add Vivino ratings and images to your results

<img src="docs/screenshot-vivino-profile.png" alt="Vivino profile on a wine sheet" width="500">

### Scanning & Input
- **Camera Barcode Scanning** — Point your phone or tablet camera at a barcode to auto-lookup details from Vivino and Open Food Facts. Works on iPhone and iPad too, through a barcode decoder served by the integration itself (no internet needed for decoding).
- **Label Scanning** — Take a photo of a label, or pick one from your photo library. It is read by the AI, or recognised by Vivino first when you are signed in with your Vivino email.
- **Manual Entry** — Add wines by hand with a comprehensive form

### Ratings & Notes
- **Interactive Half-Star Rating** — Rate wines from 0.5 to 5.0 stars
- **Structured Tasting Notes** — Record aroma, taste, finish, and overall impression
- **AI Critic Estimates** — Gemini provides estimated scores from Wine Spectator, Robert Parker, James Dunnuck, and Antonio Galloni
- **Vivino Community Ratings** — Real ratings and review counts from Vivino's user base

### Home Assistant Integration
- **HA Sensors** — Entities for total bottles, capacity percentage, and per-cabinet counts for use in automations and dashboards
- **Services** — Automate adding, removing, and moving wines via HA services, and read the inventory and racks back as service responses

## Installation

Since Home Assistant **2026.11**, HACS is built into Home Assistant under the name **Marketplace**. Follow the steps for your version. Cork Dork is not in the default catalog, so it is added as a custom repository: `https://github.com/JYves72/ha-wine-cellar`

### Home Assistant 2026.11 or newer (Marketplace)

Adding a custom repository requires a GitHub account; the Marketplace asks you to connect it the first time.

1. Go to **Settings > Marketplace**
2. In the upper-right corner, select **Add from link**
3. Under **GitHub link**, enter `https://github.com/JYves72/ha-wine-cellar`, then select **Add** (if asked for a **Type**, choose **Integration**)
4. Open **Cork Dork** in the list, select **Install**, then **Install** again to confirm
5. Restart Home Assistant

If you already had Cork Dork in HACS before updating Home Assistant, it is carried over to the Marketplace and keeps receiving updates: there is nothing to reinstall.

### Home Assistant 2026.10 or older (HACS)

1. Open **HACS**
2. Select the three dots in the top right, then **Custom repositories**
3. Add `https://github.com/JYves72/ha-wine-cellar` with category **Integration**
4. Search for **Cork Dork** and select **Download**
5. Restart Home Assistant

### Manual

1. Copy the `custom_components/wine_cellar` folder into your Home Assistant `custom_components` directory
2. Restart Home Assistant

After any update, restart Home Assistant, then hard-refresh the browser tab (Ctrl+Shift+R, or Cmd+Shift+R) or fully close and reopen the mobile app.

## Setup

1. Go to **Settings > Devices & Services > Add Integration**
2. Search for **Cork Dork** and follow the setup flow
3. Add the Lovelace card to your dashboard:

```yaml
type: custom:wine-cellar-card
title: Cork Dork
# cabinets_per_row: 3   # optional: racks per line on tablet/desktop (1 to 12)
# language: nl   # optional: en, fr, de, nl or da; defaults to your Home Assistant language
```

### AI Features (Optional)

To enable label recognition, AI analysis, wine list scanning, and batch AI scanning:

1. Get a free API key from [Google AI Studio](https://aistudio.google.com/apikey), or have the address and key of an OpenAI-compatible service
2. Go to **Settings > Devices & Services > Cork Dork > Configure**
3. Pick the **AI provider** and enter its key (and, for an OpenAI-compatible service, its base URL and model name)
4. Features unlocked:
   - **Recognize Label** button in the Add Wine dialog (camera to full analysis in one scan)
   - **AI** button on individual wines (full analysis with disposition, ratings, pricing)
   - **AI Batch Scan** button in the card header (analyze all wines at once)
   - **Scan List** button to photograph wine lists and receipts for instant analysis
   - **Gemini price fallback** when Vivino has no pricing data

### Connecting Your Vivino Cellar

There are two ways to connect your Vivino account:

- **Sign in with email and password (recommended).** Cork Dork signs in the way
  the Vivino mobile app does (OAuth against `api.vivino.com`) and reads the
  cellar from the app's own endpoints. The session renews itself, so there is
  nothing to paste and nothing to refresh by hand. The password is used once to
  sign in and is never stored. Signed in this way, **label photos are
  recognised by Vivino itself** (the same recognition as the app's camera),
  which names the exact Vivino wine and vintage; AI label reading becomes
  the fallback for labels Vivino does not know, and is optional.

  This sign-in is **unofficial**: Vivino may block it at any time. Label photos
  are sent to Vivino and appear in your Vivino scan history, and the wishlist is
  not imported this way.
- **Session cookie.** Paste your cellar URL and a session cookie copied from
  your browser; Cork Dork replays it against the website's Inertia.js cellar
  endpoint on `www.vivino.com`. When the cookie expires, a notification prompts
  you to paste a fresh one.

- **[docs/vivino-import.md](docs/vivino-import.md)** has full instructions:
  - **Integration sync:** sign in (or paste your cellar URL and session cookie)
    in **Cork Dork → Configure**, pick the Vivino mode there (Import, the default,
    never writes to your Vivino account), then use the card's button — **⬇️ Vivino
    Import** or **🔄 Vivino Sync**, whichever the mode gives you — or enable
    twice-daily auto-sync.
  - **One-time CSV export:** run a browser-console snippet and load the file via
    **📦 Inventory → Import CSV**.
- After importing, **🍇 Vivino Batch Scan** enriches wines with ratings, pricing,
  descriptions, and images from Vivino's public data.

## Default Cabinet Layout

The integration ships with 3 cabinet sections, each with 10 rows and 9 columns (90 slots per section, 270 total). The bottom row of each section defaults to a bulk bin storage zone. Rack dimensions (up to 50×50), names, depth (1-6 bottles deep), per-row storage types (Slots, Bulk Bin, Wine Box) and per-row slot counts for staggered racks can all be customized through the **Manage Racks** button in the tab bar.

## Data Sources

| Source | Data Provided |
|---|---|
| **Vivino** | Wine name, winery, region, country, type, vintage, rating, ratings count, image, grape variety, description, food pairings, alcohol %, market price, drinking window, wine style, taste profile, flavours, awards, critic scores |
| **Open Food Facts** | Wine name, brand, origin, country, image |
| **UPC Item DB** | Wine name, brand (barcode lookup) |
| **AI provider** (Google Gemini or OpenAI-compatible) | Label recognition, wine list extraction, full wine analysis (disposition, drink window, description, estimated retail price, critic rating estimates), price fallback |

## Services

| Service | Description |
|---|---|
| `wine_cellar.add_wine` | Add a wine bottle to your collection |
| `wine_cellar.remove_wine` | Remove a wine bottle to the history (optional `reason`: drank, gifted, sold, broken, spoiled, other; optional `removed_at` and `notes`). Fails if the wine ID is unknown |
| `wine_cellar.move_wine` | Move a wine to a rack slot (`row`/`col`, optional `depth`), a bin (`zone`), or Unassigned (empty `cabinet_id`). With `next_free: true` the first free slot is picked for you — in the named bin, or in the rack starting from `row`/`col` (else slot 1). Fails if the slot does not exist, is taken, or there is no room |
| `wine_cellar.get_wines` | **Response only.** Every bottle, or those in one cabinet (`cabinet_id`; empty for unassigned) |
| `wine_cellar.get_cabinets` | **Response only.** Every cabinet with its layout, capacity and bottle count |
| `wine_cellar.scan_barcode` | Look up a barcode and fire a result event |
| `wine_cellar.sync_vivino` | Import your Vivino cellar and wishlist (target: all, cellar, or wishlist). The wishlist needs the session cookie connection. |

`remove_wine` and `move_wine` also return a response when called with a
response variable (the removal, or the moved wine).

### Reading the cellar from automations and other integrations

`get_wines` and `get_cabinets` make the inventory readable outside the card —
from scripts, templates, other integrations, or an AI assistant connected to
Home Assistant:

```yaml
action: wine_cellar.get_wines
data:
  cabinet_id: cabinet-1   # optional; "" = unassigned, omit = all bottles
response_variable: cellar
# cellar.wines -> list of wine records, cellar.count -> number of bottles
```

```yaml
# Put a bottle in the first free slot of a rack (or bin), atomically
action: wine_cellar.move_wine
data:
  wine_id: 3f2c…
  cabinet_id: cabinet-1
  next_free: true
  # zone: storage-4      # optional: a bin instead of the grid
  # row: 2               # optional: start looking from this slot
  # col: 0
response_variable: moved   # moved.wine has the chosen row/col/zone/depth
```

```yaml
action: wine_cellar.get_cabinets
response_variable: racks
# racks.cabinets -> list of cabinets, racks.unassigned_count -> int
```

**Wine record** (one per bottle — two bottles of the same wine are two
records). The fields most integrations need:

| Field | Meaning |
|---|---|
| `id` | Bottle ID, used by `remove_wine` / `move_wine` |
| `name`, `winery`, `vintage`, `type` | `type` is red, white, rosé, sparkling, dessert, whisky, cider or spirit |
| `region`, `country`, `grape_variety`, `alcohol` | Text |
| `bottle_size` | Bottle size id (`half`, `standard`, `magnum`…); empty is a standard 75 cl bottle |
| `cabinet_id` | Cabinet the bottle is in; empty when unassigned |
| `row`, `col` | 0-indexed rack slot; `null` in a bin or when unassigned |
| `zone` | `""` for a rack slot, `storage-<row>` for a bin, box or shelf |
| `depth` | 0 = front of the slot; position inside a bin |
| `price` | What you paid |
| `retail_price`, `retail_price_currency` | Current market value and its currency |
| `rating`, `ratings_count` | Vivino community rating |
| `user_rating`, `tasting_notes`, `notes` | Your own rating and notes |
| `ai_ratings` | AI critic-score estimates (`rating_ws`, `rating_rp`, …) or `null` |
| `disposition`, `drink_window`, `drink_by` | When to drink it |
| `description`, `food_pairings` | Text |
| `image_url`, `back_image_url` | Photo URLs, relative to Home Assistant (`/wine_cellar/photos/…`) or Vivino's |
| `vivino_id`, `barcode`, `source` | Where the record came from |
| `added_at`, `vivino_updated_at`, `ai_updated_at`, … | ISO 8601 timestamps |

Records can carry further fields; ignore any you don't recognise.

**Cabinet record**: `id`, `name`, `type` (`grid`), `rows`, `cols`, `depth`
(bottles per slot, front to back), `storage_rows` (rows replaced by a bin or
boxes: `row`, `name`, `type`, `capacity` or `boxes`), `accepted_sizes` (bottle size ids, empty for all;
also possible on each storage row), `order`, plus
`capacity` and `bottle_count` added by `get_cabinets`.

## Sensors

| Entity | Description |
|---|---|
| `sensor.cork_dork_total_bottles` | Total number of bottles in your cellar |
| `sensor.cork_dork_capacity` | Percentage of cellar capacity used |
| `sensor.cork_dork_<rack name>` | Bottle count per rack |
| `sensor.cork_dork_vivino_cellar` | Bottles in your Vivino cellar at last sync (with sync details as attributes) |

These are the identifiers of a new install; an older install may have kept earlier ones.

## License

MIT
