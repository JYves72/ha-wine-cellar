# What each action does

A short reference for what Cork Dork calls, and when. Nothing is sent to the AI unless you ask for it.

## Adding a wine

| How you add it | What runs | What you get |
|---|---|---|
| **Barcode** (scan or typed) | Vivino barcode lookup only. No AI. | Name, winery, vintage, rating, photo, Vivino link, and Vivino's drinking window. Run "Analyze with AI" yourself to fill the rest. |
| **Label photo** | Signed in to Vivino by email: Vivino recognises the label first, and the AI only reads it if Vivino cannot. Otherwise the AI reads it, then a Vivino lookup runs. | From Vivino: the exact wine, rating and drinking window (no description, pairings or price). From the AI: name, winery, region, grapes, notes…, plus the Vivino link when a trustworthy match is found. With bottle sizes on, the AI also reads the volume printed on the label (a second, short AI call when Vivino recognised the wine). |
| **Search by name** | Vivino text search only. No AI. | A list to pick from. Only results containing at least half of the words you typed are shown; if nothing fits, the list is empty and you can use manual entry. |
| **Manual entry** | Nothing. | Exactly what you typed. |

A bottle added this way also gets, when its Vivino page is known, Vivino's current selling price (75 cl, in your currency). The price of the same vintage fills *Purchase price* and *Current value*; the price of another vintage is only shown, with a button to use it. What you typed is never replaced.

## After adding

| Action | What runs | Notes |
|---|---|---|
| **Refresh from Vivino** (wine sheet, or batch) | Vivino lookup by id when the wine is already linked, otherwise text search with a relevance check. | Updates rating, photo, grapes, description, and the drinking window, then the Vivino profile (style, taste, flavours, awards, critics) of that vintage. The current value follows Vivino's selling price for the same vintage; another vintage's price only fills an empty value (not in batch). Never changes a locked price. For a single wine, empty grapes, description or food pairings are also looked up on Vivino's search page (it describes the regional style, so it never replaces what the bottle already has; not done in batch). |
| **Link Vivino manually** | Reads the Vivino page you paste. | The link becomes permanent: never searched again, and shared with identical bottles. |
| **Wrong wine** ("Ce n'est pas le bon vin") | Cuts the Vivino tie. | The page is remembered and never proposed again. |
| **Remove the link** | Nothing is looked up. | The data already fetched is kept. |
| **Analyze with AI** (single or batch) | One AI call per distinct wine (identical bottles share the result). | Fills description, food pairings, serving temperature, drinking and peak windows. |

## Bottles imported from your Vivino cellar

They are matched to Vivino by the id of the vintage. Linking, unlinking or "Wrong wine" changes the page used for texts and ratings, not the bottle's place in the cellar synchronization.

## Where the dates come from

- **Drinking window and "drink by"**: Vivino's own recommendation for that vintage, when the wine is linked. This replaces any earlier value.
- **Peak window**: an AI estimate based on the type of wine, not specific to the vintage. It is kept inside Vivino's window and runs to its end.
- Without a Vivino link, both come from the AI, taking the rack temperature and time in the rack into account.
