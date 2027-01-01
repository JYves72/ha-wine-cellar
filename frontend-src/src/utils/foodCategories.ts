import type { Wine } from "../models";
import { normalizeText, splitMulti } from "./search";

// Groups the free-form, highly specific food-pairing suggestions written by
// the AI or Vivino ("daube de bœuf", "bœuf bourguignon", "Game (deer,
// venison)"...) into a small set of generic categories, used by the "Pairs
// with" filter and the Pairings finder, so the list doesn't balloon into
// dozens of near-synonyms (plural/singular, "grillé"/"grillée" agreement,
// etc). The wine detail view still shows the original text unchanged.
//
// Each category is a stable id, translated for display through the
// "foodCategory" group in i18n/{lang}.json, with match keywords in French and
// English, the two languages pairings are grouped for (the stable-id idea is
// from cojaski's fork). In any other Vivino/AI language the pairing is listed
// as written. Keywords are accent-free and lowercase, matching normalizeText().
//
// Checked in order, most specific (named protein/ingredient) before generic
// cooking-style buckets (grills, stews), so a dish that names its protein
// lands under that protein rather than the generic bucket.
interface FoodCategory {
  id: string;
  keywords: string[];
}

export const OTHER_FOOD_CATEGORY = "other";

// Ids every category label is keyed by, in display order.
export const FOOD_CATEGORY_IDS: string[] = [];

const FOOD_CATEGORIES: FoodCategory[] = [
  {
    id: "aperitif",
    keywords: ["aperitif", "tapas", "gougere", "amuse-bouche", "amuse bouche", "appetizer", "appetiser", "canape", "nibbles", "snack", "finger food"],
  },
  {
    id: "foie_gras",
    keywords: ["foie gras"],
  },
  {
    id: "charcuterie",
    keywords: ["charcuterie", "rillette", "saucisson", "jambon", "pate", "terrine", "salami", "chorizo", "ham", "sausage", "prosciutto", "cold cuts", "cured meat"],
  },
  {
    id: "cheese",
    keywords: ["fromage", "roquefort", "comte", "chevre", "brie", "camembert", "munster", "reblochon", "morbier", "parmesan", "cheese", "cheddar", "gouda", "gruyere", "manchego"],
  },
  {
    id: "seafood",
    keywords: ["fruits de mer", "huitre", "crevette", "homard", "crustace", "coquille", "moule", "langouste", "crabe", "sushi", "sashimi", "seafood", "shellfish", "oyster", "shrimp", "prawn", "lobster", "crab", "mussel", "clam", "scallop", "calamari"],
  },
  {
    id: "fish",
    keywords: ["poisson", "saumon", "cabillaud", "sole", "brochet", "truite", "papillote", "thon", "dorade", "morue", "bar", "fish", "salmon", "cod", "trout", "tuna", "bream", "bass", "halibut", "monkfish"],
  },
  {
    id: "duck",
    keywords: ["canard", "magret", "duck"],
  },
  {
    id: "poultry",
    keywords: ["volaille", "poulet", "poularde", "dinde", "pintade", "chapon", "poultry", "chicken", "turkey", "capon", "quail", "guinea fowl"],
  },
  {
    id: "lamb",
    keywords: ["agneau", "gigot", "lamb", "mutton"],
  },
  {
    id: "game",
    keywords: ["gibier", "cerf", "chevreuil", "sanglier", "biche", "faisan", "perdrix", "lievre", "game", "venison", "deer", "boar", "pheasant", "partridge", "hare", "rabbit"],
  },
  {
    id: "pork",
    keywords: ["pork", "veal", "porc", "veau"],
  },
  {
    id: "beef",
    keywords: ["boeuf", "entrecote", "steak", "tournedos", "viande rouge", "viandes rouges", "cote de boeuf", "beef", "ribeye", "sirloin", "burger", "hamburger", "red meat"],
  },
  {
    id: "stew",
    keywords: ["daube", "bourguignon", "carbonnade", "civet", "cassoulet", "mijote", "en sauce", "ragout", "pot-au-feu", "blanquette", "estouffade", "stew", "braised", "casserole", "goulash", "in sauce", "pot roast", "braise"],
  },
  {
    id: "grill",
    keywords: ["grillade", "grille", "barbecue", "brochette", "grill", "grilled", "bbq", "kebab", "skewer", "roast", "roasted"],
  },
  {
    id: "spicy",
    keywords: ["curry", "epice", "asiatique", "wok", "tex-mex", "mexicain", "indien", "thai", "szechuan", "curries", "spicy", "spiced", "asian", "mexican", "indian", "chinese"],
  },
  {
    id: "pasta",
    keywords: ["pasta", "pizza", "lasagna", "lasagne", "spaghetti", "gnocchi"],
  },
  {
    id: "mediterranean",
    keywords: ["~mediterran", "~provenc", "ratatouille", "tajine", "tagine"],
  },
  {
    id: "salad",
    keywords: ["salade", "salad"],
  },
  {
    id: "vegetarian",
    keywords: ["risotto", "legume", "~vegetarien", "asperge", "champignon", "quiche", "vegetable", "~vegetarian", "asparagus", "mushroom", "vegan"],
  },
  {
    id: "dessert",
    keywords: ["dessert", "chocolat", "tarte", "patisserie", "gateau", "glace", "sorbet", "fruit", "chocolate", "tart", "pastry", "pastries", "cake", "cheesecake", "berry", "berries", "strawberry", "strawberries", "raspberry", "raspberries", "ice cream", "fruity"],
  },
];

// Two matching modes per keyword:
// - default: word-boundary match allowing an optional French "e"/"s"/"es"
//   suffix (singular/plural + masc/fem agreement) without an open wildcard,
//   so short stems don't swallow unrelated words ("bar" must not match
//   "barbecue", "chevre" must not match "chevreuil", "brochet" must not
//   match "brochette").
// - "~"-prefixed: open wildcard suffix, reserved for longer stems with
//   irregular agreement (méditerranéen/-enne/-ens/-ennes) that are long
//   enough to carry no collision risk.
// - multi-word phrases (contain a space or hyphen): plain substring match,
//   already specific enough on their own.
function matchesKeyword(haystack: string, keyword: string): boolean {
  if (keyword.includes(" ") || keyword.includes("-")) {
    return haystack.includes(keyword);
  }
  if (keyword.startsWith("~")) {
    return new RegExp(`\\b${keyword.slice(1)}\\w*\\b`).test(haystack);
  }
  return new RegExp(`\\b${keyword}(?:e?s?)\\b`).test(haystack);
}

for (const category of FOOD_CATEGORIES) FOOD_CATEGORY_IDS.push(category.id);

const GROUPED_LANGUAGES = ["fr", "en"];

// Maps one split pairing ("daube de bœuf", "Beef") to its category id
// ("stew", "beef"), or OTHER_FOOD_CATEGORY when nothing matches — keeping the
// list short is the whole point. In a language we have no keywords for, the
// pairing comes back as written (capitalised); isFoodCategoryId() tells the
// two apart.
export function categorizeFoodPairing(pairing: string, language: string): string {
  if (!GROUPED_LANGUAGES.includes(language)) {
    const text = pairing.trim();
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
  const haystack = normalizeText(pairing);
  if (!haystack) return OTHER_FOOD_CATEGORY;
  for (const category of FOOD_CATEGORIES) {
    if (category.keywords.some((kw) => matchesKeyword(haystack, kw))) {
      return category.id;
    }
  }
  return OTHER_FOOD_CATEGORY;
}

export function isFoodCategoryId(value: string): boolean {
  return value === OTHER_FOOD_CATEGORY || FOOD_CATEGORY_IDS.includes(value);
}

export const FOOD_ICONS: Record<string, string> = {
  aperitif: "🫒",
  foie_gras: "🍞",
  charcuterie: "🥓",
  cheese: "🧀",
  seafood: "🦪",
  fish: "🐟",
  duck: "🦆",
  poultry: "🍗",
  lamb: "🐑",
  game: "🦌",
  beef: "🥩",
  pork: "🐖",
  pasta: "🍝",
  stew: "🍲",
  grill: "🔥",
  spicy: "🌶️",
  mediterranean: "🍅",
  salad: "🥗",
  vegetarian: "🥦",
  dessert: "🍰",
  other: "🍽️",
};

// A wine's pairings as category ids, each once. The card asks for every wine
// at every render, and matching runs a few hundred patterns per pairing: the
// answer is kept for as long as the wine object lives (see haystackCache).
const categoriesCache = new WeakMap<Wine, { language: string; text: string; ids: string[] }>();

export function foodCategoriesOf(wine: Wine, language: string): string[] {
  const text = wine.food_pairings || "";
  const cached = categoriesCache.get(wine);
  if (cached && cached.language === language && cached.text === text) return cached.ids;
  const ids = [...new Set(splitMulti(text).map((p) => categorizeFoodPairing(p, language)))];
  categoriesCache.set(wine, { language, text, ids });
  return ids;
}
