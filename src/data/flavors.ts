import type { FlavorNode } from "./types";

export const flavors: FlavorNode[] = [
  // ============================================================
  // L1: Fruity
  // ============================================================
  { id: "fruity", level: 1, parent_id: null, name_ja: "フルーティー", name_en: "Fruity", synonyms: ["果実感", "フルーツ"], color: "#e74c8b" },

  // L2
  { id: "berry", level: 2, parent_id: "fruity", name_ja: "ベリー", name_en: "Berry", synonyms: ["漿果"], color: "#c2185b" },
  { id: "citrus", level: 2, parent_id: "fruity", name_ja: "シトラス", name_en: "Citrus", synonyms: ["柑橘"], color: "#ff6090" },
  { id: "stone-fruit", level: 2, parent_id: "fruity", name_ja: "ストーンフルーツ", name_en: "Stone Fruit", synonyms: ["核果"], color: "#e91e63" },
  { id: "tropical", level: 2, parent_id: "fruity", name_ja: "トロピカル", name_en: "Tropical", synonyms: ["南国フルーツ"], color: "#f06292" },
  { id: "dried-fruit", level: 2, parent_id: "fruity", name_ja: "ドライフルーツ", name_en: "Dried Fruit", synonyms: ["乾燥果実"], color: "#ad1457" },

  // L3 — Berry
  { id: "strawberry", level: 3, parent_id: "berry", name_ja: "ストロベリー", name_en: "Strawberry", synonyms: ["いちご", "苺"] },
  { id: "blueberry", level: 3, parent_id: "berry", name_ja: "ブルーベリー", name_en: "Blueberry", synonyms: [] },
  { id: "raspberry", level: 3, parent_id: "berry", name_ja: "ラズベリー", name_en: "Raspberry", synonyms: ["木いちご"] },
  { id: "blackberry", level: 3, parent_id: "berry", name_ja: "ブラックベリー", name_en: "Blackberry", synonyms: [] },
  { id: "cranberry", level: 3, parent_id: "berry", name_ja: "クランベリー", name_en: "Cranberry", synonyms: [] },

  // L3 — Citrus
  { id: "lemon", level: 3, parent_id: "citrus", name_ja: "レモン", name_en: "Lemon", synonyms: ["檸檬"] },
  { id: "orange", level: 3, parent_id: "citrus", name_ja: "オレンジ", name_en: "Orange", synonyms: ["みかん"] },
  { id: "grapefruit", level: 3, parent_id: "citrus", name_ja: "グレープフルーツ", name_en: "Grapefruit", synonyms: [] },
  { id: "lime", level: 3, parent_id: "citrus", name_ja: "ライム", name_en: "Lime", synonyms: [] },
  { id: "yuzu", level: 3, parent_id: "citrus", name_ja: "ゆず", name_en: "Yuzu", synonyms: ["柚子"] },

  // L3 — Stone Fruit
  { id: "peach", level: 3, parent_id: "stone-fruit", name_ja: "ピーチ", name_en: "Peach", synonyms: ["桃", "もも"] },
  { id: "apricot", level: 3, parent_id: "stone-fruit", name_ja: "アプリコット", name_en: "Apricot", synonyms: ["杏", "あんず"] },
  { id: "cherry", level: 3, parent_id: "stone-fruit", name_ja: "チェリー", name_en: "Cherry", synonyms: ["さくらんぼ"] },
  { id: "plum", level: 3, parent_id: "stone-fruit", name_ja: "プラム", name_en: "Plum", synonyms: ["すもも"] },

  // L3 — Tropical
  { id: "mango", level: 3, parent_id: "tropical", name_ja: "マンゴー", name_en: "Mango", synonyms: [] },
  { id: "pineapple", level: 3, parent_id: "tropical", name_ja: "パイナップル", name_en: "Pineapple", synonyms: [] },
  { id: "passion-fruit", level: 3, parent_id: "tropical", name_ja: "パッションフルーツ", name_en: "Passion Fruit", synonyms: [] },
  { id: "guava", level: 3, parent_id: "tropical", name_ja: "グアバ", name_en: "Guava", synonyms: [] },
  { id: "papaya", level: 3, parent_id: "tropical", name_ja: "パパイヤ", name_en: "Papaya", synonyms: [] },

  // L3 — Dried Fruit
  { id: "raisin", level: 3, parent_id: "dried-fruit", name_ja: "レーズン", name_en: "Raisin", synonyms: ["干しぶどう"] },
  { id: "fig", level: 3, parent_id: "dried-fruit", name_ja: "いちじく", name_en: "Fig", synonyms: ["無花果"] },
  { id: "date", level: 3, parent_id: "dried-fruit", name_ja: "デーツ", name_en: "Date", synonyms: ["なつめやし"] },
  { id: "prune", level: 3, parent_id: "dried-fruit", name_ja: "プルーン", name_en: "Prune", synonyms: ["乾燥プラム"] },

  // ============================================================
  // L1: Floral
  // ============================================================
  { id: "floral", level: 1, parent_id: null, name_ja: "フローラル", name_en: "Floral", synonyms: ["花", "花のような"], color: "#ab47bc" },

  // L2
  { id: "jasmine-like", level: 2, parent_id: "floral", name_ja: "ジャスミン系", name_en: "Jasmine-like", synonyms: [], color: "#ba68c8" },
  { id: "rose-like", level: 2, parent_id: "floral", name_ja: "ローズ系", name_en: "Rose-like", synonyms: [], color: "#9c27b0" },
  { id: "herbal-floral", level: 2, parent_id: "floral", name_ja: "ハーブ花系", name_en: "Herbal Floral", synonyms: [], color: "#8e24aa" },

  // L3 — Jasmine-like
  { id: "jasmine", level: 3, parent_id: "jasmine-like", name_ja: "ジャスミン", name_en: "Jasmine", synonyms: ["茉莉花"] },
  { id: "honeysuckle", level: 3, parent_id: "jasmine-like", name_ja: "ハニーサックル", name_en: "Honeysuckle", synonyms: ["スイカズラ"] },
  { id: "orange-blossom", level: 3, parent_id: "jasmine-like", name_ja: "オレンジブロッサム", name_en: "Orange Blossom", synonyms: ["ネロリ"] },

  // L3 — Rose-like
  { id: "rose", level: 3, parent_id: "rose-like", name_ja: "ローズ", name_en: "Rose", synonyms: ["バラ", "薔薇"] },
  { id: "lavender", level: 3, parent_id: "rose-like", name_ja: "ラベンダー", name_en: "Lavender", synonyms: [] },
  { id: "violet", level: 3, parent_id: "rose-like", name_ja: "スミレ", name_en: "Violet", synonyms: ["バイオレット"] },

  // L3 — Herbal Floral
  { id: "chamomile", level: 3, parent_id: "herbal-floral", name_ja: "カモミール", name_en: "Chamomile", synonyms: [] },
  { id: "elderflower", level: 3, parent_id: "herbal-floral", name_ja: "エルダーフラワー", name_en: "Elderflower", synonyms: [] },
  { id: "hibiscus", level: 3, parent_id: "herbal-floral", name_ja: "ハイビスカス", name_en: "Hibiscus", synonyms: [] },

  // ============================================================
  // L1: Sweet
  // ============================================================
  { id: "sweet", level: 1, parent_id: null, name_ja: "スウィート", name_en: "Sweet", synonyms: ["甘い", "甘味"], color: "#ff9800" },

  // L2
  { id: "brown-sugar", level: 2, parent_id: "sweet", name_ja: "ブラウンシュガー系", name_en: "Brown Sugar", synonyms: ["黒糖"], color: "#ef6c00" },
  { id: "caramel-like", level: 2, parent_id: "sweet", name_ja: "キャラメル系", name_en: "Caramel-like", synonyms: [], color: "#f57c00" },
  { id: "honey-like", level: 2, parent_id: "sweet", name_ja: "ハニー系", name_en: "Honey-like", synonyms: [], color: "#ff8f00" },
  { id: "vanilla-like", level: 2, parent_id: "sweet", name_ja: "バニラ系", name_en: "Vanilla-like", synonyms: [], color: "#ffa726" },

  // L3 — Brown Sugar
  { id: "muscovado", level: 3, parent_id: "brown-sugar", name_ja: "マスコバド糖", name_en: "Muscovado", synonyms: ["黒砂糖"] },
  { id: "molasses", level: 3, parent_id: "brown-sugar", name_ja: "モラセス", name_en: "Molasses", synonyms: ["糖蜜"] },
  { id: "maple-syrup", level: 3, parent_id: "brown-sugar", name_ja: "メープルシロップ", name_en: "Maple Syrup", synonyms: ["楓糖"] },

  // L3 — Caramel-like
  { id: "caramel", level: 3, parent_id: "caramel-like", name_ja: "キャラメル", name_en: "Caramel", synonyms: [] },
  { id: "toffee", level: 3, parent_id: "caramel-like", name_ja: "トフィー", name_en: "Toffee", synonyms: [] },
  { id: "butterscotch", level: 3, parent_id: "caramel-like", name_ja: "バタースコッチ", name_en: "Butterscotch", synonyms: [] },

  // L3 — Honey-like
  { id: "honey", level: 3, parent_id: "honey-like", name_ja: "はちみつ", name_en: "Honey", synonyms: ["蜂蜜", "ハニー"] },
  { id: "cane-sugar", level: 3, parent_id: "honey-like", name_ja: "きび砂糖", name_en: "Cane Sugar", synonyms: ["サトウキビ"] },

  // L3 — Vanilla-like
  { id: "vanilla", level: 3, parent_id: "vanilla-like", name_ja: "バニラ", name_en: "Vanilla", synonyms: [] },
  { id: "marshmallow", level: 3, parent_id: "vanilla-like", name_ja: "マシュマロ", name_en: "Marshmallow", synonyms: [] },
  { id: "nougat", level: 3, parent_id: "vanilla-like", name_ja: "ヌガー", name_en: "Nougat", synonyms: [] },

  // ============================================================
  // L1: Nutty & Chocolaty
  // ============================================================
  { id: "nutty-chocolaty", level: 1, parent_id: null, name_ja: "ナッツ & チョコレート", name_en: "Nutty & Chocolaty", synonyms: ["ナッティ", "チョコ"], color: "#8d6e63" },

  // L2
  { id: "nutty", level: 2, parent_id: "nutty-chocolaty", name_ja: "ナッツ", name_en: "Nutty", synonyms: [], color: "#795548" },
  { id: "chocolaty", level: 2, parent_id: "nutty-chocolaty", name_ja: "チョコレート", name_en: "Chocolaty", synonyms: ["ショコラ"], color: "#6d4c41" },
  { id: "cocoa-like", level: 2, parent_id: "nutty-chocolaty", name_ja: "ココア系", name_en: "Cocoa-like", synonyms: [], color: "#5d4037" },

  // L3 — Nutty
  { id: "almond", level: 3, parent_id: "nutty", name_ja: "アーモンド", name_en: "Almond", synonyms: [] },
  { id: "hazelnut", level: 3, parent_id: "nutty", name_ja: "ヘーゼルナッツ", name_en: "Hazelnut", synonyms: [] },
  { id: "walnut", level: 3, parent_id: "nutty", name_ja: "くるみ", name_en: "Walnut", synonyms: ["ウォールナッツ"] },
  { id: "peanut", level: 3, parent_id: "nutty", name_ja: "ピーナッツ", name_en: "Peanut", synonyms: ["落花生"] },
  { id: "cashew", level: 3, parent_id: "nutty", name_ja: "カシューナッツ", name_en: "Cashew", synonyms: [] },

  // L3 — Chocolaty
  { id: "dark-chocolate", level: 3, parent_id: "chocolaty", name_ja: "ダークチョコレート", name_en: "Dark Chocolate", synonyms: ["ビターチョコ"] },
  { id: "milk-chocolate", level: 3, parent_id: "chocolaty", name_ja: "ミルクチョコレート", name_en: "Milk Chocolate", synonyms: [] },
  { id: "white-chocolate", level: 3, parent_id: "chocolaty", name_ja: "ホワイトチョコレート", name_en: "White Chocolate", synonyms: [] },

  // L3 — Cocoa-like
  { id: "cocoa", level: 3, parent_id: "cocoa-like", name_ja: "ココア", name_en: "Cocoa", synonyms: ["カカオ"] },
  { id: "cacao-nib", level: 3, parent_id: "cocoa-like", name_ja: "カカオニブ", name_en: "Cacao Nib", synonyms: [] },

  // ============================================================
  // L1: Roasted
  // ============================================================
  { id: "roasted", level: 1, parent_id: null, name_ja: "ロースト", name_en: "Roasted", synonyms: ["焙煎", "焦げ"], color: "#d84315" },

  // L2
  { id: "toasty", level: 2, parent_id: "roasted", name_ja: "トースト系", name_en: "Toasty", synonyms: [], color: "#bf360c" },
  { id: "smoky", level: 2, parent_id: "roasted", name_ja: "スモーキー", name_en: "Smoky", synonyms: ["燻製"], color: "#e64a19" },
  { id: "cereal-like", level: 2, parent_id: "roasted", name_ja: "シリアル系", name_en: "Cereal-like", synonyms: ["穀物"], color: "#ff5722" },

  // L3 — Toasty
  { id: "toast", level: 3, parent_id: "toasty", name_ja: "トースト", name_en: "Toast", synonyms: ["パン焼き"] },
  { id: "roasted-almond", level: 3, parent_id: "toasty", name_ja: "ローストアーモンド", name_en: "Roasted Almond", synonyms: [] },
  { id: "sesame", level: 3, parent_id: "toasty", name_ja: "ごま", name_en: "Sesame", synonyms: ["胡麻"] },

  // L3 — Smoky
  { id: "wood-smoke", level: 3, parent_id: "smoky", name_ja: "ウッドスモーク", name_en: "Wood Smoke", synonyms: ["薪"] },
  { id: "tobacco", level: 3, parent_id: "smoky", name_ja: "タバコ", name_en: "Tobacco", synonyms: [] },
  { id: "charred", level: 3, parent_id: "smoky", name_ja: "チャード", name_en: "Charred", synonyms: ["炭焼き"] },

  // L3 — Cereal-like
  { id: "malt", level: 3, parent_id: "cereal-like", name_ja: "モルト", name_en: "Malt", synonyms: ["麦芽"] },
  { id: "grain", level: 3, parent_id: "cereal-like", name_ja: "グレイン", name_en: "Grain", synonyms: ["穀物"] },
  { id: "oat", level: 3, parent_id: "cereal-like", name_ja: "オーツ", name_en: "Oat", synonyms: ["オートミール"] },

  // ============================================================
  // L1: Spices
  // ============================================================
  { id: "spices", level: 1, parent_id: null, name_ja: "スパイス", name_en: "Spices", synonyms: ["香辛料"], color: "#f4511e" },

  // L2
  { id: "warm-spice", level: 2, parent_id: "spices", name_ja: "ウォームスパイス", name_en: "Warm Spice", synonyms: ["温かみ"], color: "#e64919" },
  { id: "pungent-spice", level: 2, parent_id: "spices", name_ja: "パンジェントスパイス", name_en: "Pungent Spice", synonyms: ["刺激"], color: "#ff7043" },
  { id: "sweet-spice", level: 2, parent_id: "spices", name_ja: "スウィートスパイス", name_en: "Sweet Spice", synonyms: [], color: "#ff8a65" },

  // L3 — Warm Spice
  { id: "cinnamon", level: 3, parent_id: "warm-spice", name_ja: "シナモン", name_en: "Cinnamon", synonyms: ["桂皮"] },
  { id: "clove", level: 3, parent_id: "warm-spice", name_ja: "クローブ", name_en: "Clove", synonyms: ["丁子"] },
  { id: "nutmeg", level: 3, parent_id: "warm-spice", name_ja: "ナツメグ", name_en: "Nutmeg", synonyms: [] },

  // L3 — Pungent Spice
  { id: "black-pepper", level: 3, parent_id: "pungent-spice", name_ja: "ブラックペッパー", name_en: "Black Pepper", synonyms: ["黒胡椒"] },
  { id: "ginger", level: 3, parent_id: "pungent-spice", name_ja: "ジンジャー", name_en: "Ginger", synonyms: ["生姜"] },
  { id: "cardamom", level: 3, parent_id: "pungent-spice", name_ja: "カルダモン", name_en: "Cardamom", synonyms: [] },

  // L3 — Sweet Spice
  { id: "star-anise", level: 3, parent_id: "sweet-spice", name_ja: "スターアニス", name_en: "Star Anise", synonyms: ["八角"] },
  { id: "allspice", level: 3, parent_id: "sweet-spice", name_ja: "オールスパイス", name_en: "Allspice", synonyms: [] },
  { id: "fennel", level: 3, parent_id: "sweet-spice", name_ja: "フェンネル", name_en: "Fennel", synonyms: ["ウイキョウ"] },

  // ============================================================
  // L1: Green & Vegetative
  // ============================================================
  { id: "green-vegetative", level: 1, parent_id: null, name_ja: "グリーン & ベジタティブ", name_en: "Green & Vegetative", synonyms: ["青い", "植物的"], color: "#43a047" },

  // L2
  { id: "herbal", level: 2, parent_id: "green-vegetative", name_ja: "ハーバル", name_en: "Herbal", synonyms: ["ハーブ"], color: "#388e3c" },
  { id: "grassy", level: 2, parent_id: "green-vegetative", name_ja: "グラッシー", name_en: "Grassy", synonyms: ["草"], color: "#2e7d32" },
  { id: "vegetal", level: 2, parent_id: "green-vegetative", name_ja: "ベジタル", name_en: "Vegetal", synonyms: ["野菜的"], color: "#66bb6a" },

  // L3 — Herbal
  { id: "mint", level: 3, parent_id: "herbal", name_ja: "ミント", name_en: "Mint", synonyms: ["ハッカ"] },
  { id: "sage", level: 3, parent_id: "herbal", name_ja: "セージ", name_en: "Sage", synonyms: [] },
  { id: "thyme", level: 3, parent_id: "herbal", name_ja: "タイム", name_en: "Thyme", synonyms: [] },
  { id: "basil", level: 3, parent_id: "herbal", name_ja: "バジル", name_en: "Basil", synonyms: [] },

  // L3 — Grassy
  { id: "fresh-grass", level: 3, parent_id: "grassy", name_ja: "フレッシュグラス", name_en: "Fresh Grass", synonyms: ["青草"] },
  { id: "hay", level: 3, parent_id: "grassy", name_ja: "ヘイ", name_en: "Hay", synonyms: ["干し草"] },
  { id: "green-tea", level: 3, parent_id: "grassy", name_ja: "グリーンティー", name_en: "Green Tea", synonyms: ["緑茶", "煎茶"] },

  // L3 — Vegetal
  { id: "cucumber", level: 3, parent_id: "vegetal", name_ja: "きゅうり", name_en: "Cucumber", synonyms: [] },
  { id: "bell-pepper", level: 3, parent_id: "vegetal", name_ja: "ピーマン", name_en: "Bell Pepper", synonyms: ["パプリカ"] },
  { id: "celery", level: 3, parent_id: "vegetal", name_ja: "セロリ", name_en: "Celery", synonyms: [] },

  // ============================================================
  // L1: Sour & Fermented
  // ============================================================
  { id: "sour-fermented", level: 1, parent_id: null, name_ja: "サワー & 発酵", name_en: "Sour & Fermented", synonyms: ["酸味", "発酵"], color: "#5c6bc0" },

  // L2
  { id: "bright-acid", level: 2, parent_id: "sour-fermented", name_ja: "ブライトアシッド", name_en: "Bright Acid", synonyms: ["明るい酸味"], color: "#3f51b5" },
  { id: "winey", level: 2, parent_id: "sour-fermented", name_ja: "ワイニー", name_en: "Winey", synonyms: ["ワインのような"], color: "#5c6bc0" },
  { id: "fermented", level: 2, parent_id: "sour-fermented", name_ja: "ファーメンテッド", name_en: "Fermented", synonyms: ["発酵感"], color: "#7986cb" },

  // L3 — Bright Acid
  { id: "citric-acid", level: 3, parent_id: "bright-acid", name_ja: "クエン酸的", name_en: "Citric Acid", synonyms: ["シトリック"] },
  { id: "malic-acid", level: 3, parent_id: "bright-acid", name_ja: "リンゴ酸的", name_en: "Malic Acid", synonyms: ["マリック"] },
  { id: "tartaric-acid", level: 3, parent_id: "bright-acid", name_ja: "酒石酸的", name_en: "Tartaric Acid", synonyms: ["タルタリック"] },
  { id: "phosphoric-acid", level: 3, parent_id: "bright-acid", name_ja: "リン酸的", name_en: "Phosphoric Acid", synonyms: ["コーラ的な酸"] },

  // L3 — Winey
  { id: "red-wine", level: 3, parent_id: "winey", name_ja: "赤ワイン", name_en: "Red Wine", synonyms: [] },
  { id: "white-wine", level: 3, parent_id: "winey", name_ja: "白ワイン", name_en: "White Wine", synonyms: [] },
  { id: "whiskey", level: 3, parent_id: "winey", name_ja: "ウイスキー", name_en: "Whiskey", synonyms: ["ウィスキー"] },

  // L3 — Fermented
  { id: "yogurt", level: 3, parent_id: "fermented", name_ja: "ヨーグルト", name_en: "Yogurt", synonyms: [] },
  { id: "vinegar", level: 3, parent_id: "fermented", name_ja: "ビネガー", name_en: "Vinegar", synonyms: ["酢"] },
  { id: "koji", level: 3, parent_id: "fermented", name_ja: "こうじ", name_en: "Koji", synonyms: ["麹"] },
];

// Build lookup map (module-level, O(1) access)
export const flavorMap = new Map<string, FlavorNode>();
for (const f of flavors) {
  flavorMap.set(f.id, f);
}
