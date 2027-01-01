"""Constants for Wine Cellar Tracker."""

DOMAIN = "wine_cellar"
STORAGE_KEY = "wine_cellar"
STORAGE_VERSION = 1

# "whisky" is a non-wine type. It reuses the wine fields (winery =
# distillery, grape_variety = cask/maturation, vintage = distillation year)
# so nothing in the storage shape changes. Vivino has no whisky data at
# all, so every Vivino path skips it and only the AI enrichment applies.
#
# "cider" follows the same pattern (winery = cider house, grape_variety = apple
# varieties, vintage = harvest year). Unlike whisky, Vivino does list ciders
# (type id 25), so they go through the normal Vivino lookups.
#
# "spirit" is the original integration's one type for every distilled drink
# (rum, gin, cognac... and its whiskies), kept under the same name so data
# moves between the two. grape_variety holds the style ("Agricole Rum"). We
# keep "whisky" as a type of its own.
WINE_TYPES = ["red", "white", "rosé", "sparkling", "dessert", "whisky", "cider", "spirit"]

# Types the wine aging rules and wine-critic scores don't cover: the batch
# disposition analysis does not ask the AI about them ("Drink Now" by default).
NON_WINE_TYPES = ("whisky", "cider", "spirit")

# The types Vivino has no data for, so every Vivino path skips them.
SPIRIT_TYPES = ("whisky", "spirit")

WINE_TYPE_COLORS = {
    "red": "#722F37",
    "white": "#F5E6CA",
    "rosé": "#E8A0BF",
    "sparkling": "#D4E09B",
    "dessert": "#DAA520",
    "whisky": "#B5651D",
    "cider": "#8DB600",
    "spirit": "#2E8B9A",
}

DEFAULT_CABINETS = [
    {
        "id": "cabinet-1",
        "name": "Section 1",
        "type": "grid",
        "rows": 10,
        "cols": 9,
        "depth": 1,
        "has_bottom_zone": False,
        "bottom_zone_name": "",
        "storage_rows": [{"row": 9, "name": "Box Storage", "type": "bulk", "capacity": 20}],
        "order": 0,
    },
    {
        "id": "cabinet-2",
        "name": "Section 2",
        "type": "grid",
        "rows": 10,
        "cols": 9,
        "depth": 1,
        "has_bottom_zone": False,
        "bottom_zone_name": "",
        "storage_rows": [{"row": 9, "name": "Box Storage", "type": "bulk", "capacity": 20}],
        "order": 1,
    },
    {
        "id": "cabinet-3",
        "name": "Section 3",
        "type": "grid",
        "rows": 10,
        "cols": 9,
        "depth": 1,
        "has_bottom_zone": False,
        "bottom_zone_name": "",
        "storage_rows": [{"row": 9, "name": "Box Storage", "type": "bulk", "capacity": 20}],
        "order": 2,
    },
]

CONF_CABINETS = "cabinets"
CONF_WINES = "wines"
CONF_BARCODE_CACHE = "barcode_cache"
# Enough that a normal cellar never evicts; small enough that the store
# file cannot grow without bound from scanning alone.
BARCODE_CACHE_MAX = 500
CONF_BUY_LIST = "buy_list"
CONF_WINE_HISTORY = "wine_history"
CONF_SETTINGS = "settings"

CONF_GEMINI_API_KEY = "gemini_api_key"
CONF_GEMINI_MODEL = "gemini_model"
DEFAULT_GEMINI_MODEL = "gemini-flash-lite-latest"

# AI provider: "gemini" (Google direct) or "openai_compatible" (any relay /
# aggregator / self-hosted server exposing the standard chat completions API).
CONF_AI_PROVIDER = "ai_provider"
CONF_AI_BASE_URL = "ai_base_url"
CONF_AI_API_KEY = "ai_api_key"
CONF_AI_MODEL = "ai_model"
DEFAULT_AI_PROVIDER = "gemini"
AI_PROVIDERS = ["gemini", "openai_compatible"]

CONF_METADATA_LANGUAGE = "metadata_language"
# Language and currency lists live in locales.py. Nothing stored (or "") means
# "follow Home Assistant's own setting".

CONF_METADATA_CURRENCY = "metadata_currency"

# When Vivino finds no confident match, offer AI as a fallback instead of
# applying automatically. "always" skips asking and just uses AI every time.
CONF_AI_FALLBACK_ALWAYS = "ai_fallback_always"

# When Vivino's photo differs from the one the user already has, the card asks
# which to keep. With this on it never asks: the user's photo always stays.
CONF_VIVINO_KEEP_PHOTO = "vivino_keep_photo"

# Whether "whisky" and "spirit" are offered as a selectable bottle type in the UI (add-wine
# type dropdown, edit-type dropdown, filter chips). Off by default: most
# cellars track wine only. Existing whisky-typed bottles keep displaying
# correctly either way — this only gates what's offered, not what's stored.
CONF_ENABLE_WHISKY = "enable_whisky"

# Same opt-in for "cider" (off by default, only gates what the UI offers).
CONF_ENABLE_CIDER = "enable_cider"

# Bottle sizes (see bottle_sizes.py), off by default: whether the card offers
# them and racks refuse the sizes they do not take, the size list with the
# user's changes, and the unit volumes are shown in ("" = by country).
CONF_BOTTLE_SIZES_ENABLED = "bottle_sizes_enabled"
CONF_BOTTLE_SIZES = "bottle_sizes"
CONF_VOLUME_UNIT = "volume_unit"

# Show competition medals in the Vivino profile (off by default).
CONF_SHOW_VIVINO_AWARDS = "show_vivino_awards"

# Write the vintage on every bottle of the racks (off by default).
CONF_SHOW_VINTAGE = "show_vintage"

# The header's Add Wine button opens the quick add: label photo, short review,
# one button to place (off by default).
CONF_QUICK_ADD = "quick_add"

# Which wine type the add-wine form starts on. Moved here (an in-card
# setting) from Home Assistant's own config/options flow, which is a
# better fit for account/connection-level settings (API keys, Vivino
# cookie) than a per-cellar display preference like this one.
CONF_DEFAULT_WINE_TYPE = "default_wine_type"
DEFAULT_WINE_TYPE = "red"

# How the drink/hold/past-peak disposition is drawn on a bottle: "letter"
# (default) is the classic D/H/P badge; "label" a "Drink"/"Hold"/"Past" text
# pill along the bottom edge; "dot" a plain colored ring with no letter
# (green/blue/red) for a subtler look; "off" nothing.
CONF_DISPOSITION_DISPLAY = "disposition_display"
DISPOSITION_DISPLAY_LETTER = "letter"
DISPOSITION_DISPLAY_LABEL = "label"
DISPOSITION_DISPLAY_DOT = "dot"
DISPOSITION_DISPLAY_OFF = "off"
DISPOSITION_DISPLAY_CHOICES = [
    DISPOSITION_DISPLAY_LETTER,
    DISPOSITION_DISPLAY_LABEL,
    DISPOSITION_DISPLAY_DOT,
    DISPOSITION_DISPLAY_OFF,
]
DEFAULT_DISPOSITION_DISPLAY = DISPOSITION_DISPLAY_LETTER

# The card's own background picture, uploaded from Settings: the URL of a
# file under the photo directory (see photos.store_background), or absent for
# the theme's own background.
CONF_CARD_BACKGROUND = "card_background"

# How many timestamped server backups to keep on disk. Older ones are pruned
# after each new save; 0 keeps every backup forever.
# Arrangement findings the user has waved off for good. Kept as a list of
# stable finding ids so a dismissed suggestion never comes back on re-analysis.
CONF_DISMISSED_ARRANGEMENTS = "dismissed_arrangements"

CONF_SERVER_BACKUP_KEEP = "server_backup_keep"
DEFAULT_SERVER_BACKUP_KEEP = 10
SERVER_BACKUP_KEEP_CHOICES = [0, 5, 10, 20, 50]

CONF_VIVINO_SESSION_COOKIE = "vivino_session_cookie"
CONF_VIVINO_CELLAR_URL = "vivino_cellar_url"
CONF_VIVINO_AUTO_SYNC = "vivino_auto_sync"

# Alternative to the cookie: sign in like the Vivino mobile app (OAuth password
# grant against api.vivino.com). Only the email is kept in the options; the
# password is used once to obtain tokens and never stored. When an email is
# set it takes precedence over the cookie + cellar URL.
CONF_VIVINO_EMAIL = "vivino_email"
CONF_VIVINO_PASSWORD = "vivino_password"

# Bottle sources written by the account sync: their vivino_id is a Vivino
# *vintage* id. Public search results are marked "vivino"/"vivino_search"/
# "vivino_api" and carry wine ids, so a "vivino" prefix does not tell them apart.
VINTAGE_ID_SOURCES = ("vivino_account", "vivino_cellar")

# What the Vivino connection is allowed to do. "import" mirrors the Vivino
# cellar into Cork Dork and never writes to the user's Vivino account;
# "sync" is the full two-way reconcile that also pushes Cork Dork changes
# back to Vivino. Import is the default so connecting an account never
# modifies it unless the user explicitly opts in.
CONF_VIVINO_MODE = "vivino_mode"
VIVINO_MODE_SYNC = "sync"
VIVINO_MODE_IMPORT = "import"
VIVINO_MODES = [VIVINO_MODE_IMPORT, VIVINO_MODE_SYNC]
DEFAULT_VIVINO_MODE = VIVINO_MODE_IMPORT

VIVINO_AUTO_SYNC_INTERVAL_HOURS = 12

# Where the wine is brought up to serving temperature ("chambering"). A
# single global sensor — not per-zone, per-cabinet fields below are the
# storage-side temperature/humidity, this is the separate room-side one.
CONF_CHAMBERING_ROOM_SENSOR = "chambering_room_sensor"

# Thermal time constant (tau) of a bottle warming in still room air, per
# Newton's law of heating: the gap to the room temperature shrinks by a
# factor e every tau minutes. A rough starting point from a back-of-envelope
# estimate (not a measurement) — meant to be tuned by timing a real bottle.
CONF_CHAMBERING_TIME_CONSTANT_MINUTES = "chambering_time_constant_minutes"
DEFAULT_CHAMBERING_TIME_CONSTANT_MINUTES = 75

# How long a bottle must have sat in its current zone before that zone's
# sensor reading is trusted as the bottle's own temperature.
CONF_CHAMBERING_EQUILIBRATION_HOURS = "chambering_equilibration_hours"
DEFAULT_CHAMBERING_EQUILIBRATION_HOURS = 24

ATTR_TOTAL_BOTTLES = "total_bottles"
ATTR_TOTAL_CAPACITY = "total_capacity"

FRONTEND_VERSION = "20270101p"
