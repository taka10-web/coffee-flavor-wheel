import type { Tip } from "./types";

export const tips: Tip[] = [
  {
    tip_id: "tip-general-01",
    scope: "global",
    title_ja: "共通語彙でブレを減らす",
    title_en: "Reduce variance with shared vocabulary",
    body_ja: "WCR Sensory Lexiconでは110以上のフレーバー属性に「参照（Reference）」と「強度（Intensity）」を定義。共通の物差しを使うことで、テイスター間のブレが減ります。",
    body_en: "The WCR Sensory Lexicon defines 'Reference' and 'Intensity' for over 110 flavor attributes, reducing variability between tasters.",
    sources: [
      { title: "WCR Sensory Lexicon", url: "https://worldcoffeeresearch.org/resources/sensory-lexicon" },
    ],
  },
  {
    tip_id: "tip-general-02",
    scope: "global",
    title_ja: "「酸っぱさ」と「柑橘」は別に考える",
    title_en: "Distinguish 'sour' from 'citrus'",
    body_ja: "基本味（酸味・甘味・苦味）と香気（柑橘・ベリー等）は別の感覚です。カッピング時はまず味を捉え、次にレトロネーザルで香りを分解すると整理しやすくなります。",
    body_en: "Basic tastes (sour, sweet, bitter) and aromas (citrus, berry) are separate senses. During cupping, first identify tastes, then retro-nasal aromas.",
    sources: [
      { title: "SCA Coffee Taster's Flavor Wheel", url: "https://sca.coffee/research/coffee-tasters-flavor-wheel" },
    ],
  },
  {
    tip_id: "tip-general-03",
    scope: "global",
    title_ja: "カッピング手順の基本",
    title_en: "Cupping protocol basics",
    body_ja: "SCA方式のカッピングでは、まず粉のドライアロマを嗅ぎ、湯を注いで4分後にクラストをブレイク。温度が下がるにつれ香りの変化を追います。",
    body_en: "In SCA cupping, smell dry grounds first, then break the crust after 4 minutes. Track aroma changes as the coffee cools.",
    sources: [
      { title: "SCA Cupping Protocols", url: "https://sca.coffee/research/protocols-best-practices" },
    ],
  },
  {
    tip_id: "tip-fruity",
    scope: "category",
    target_id: "fruity",
    title_ja: "フルーティーの中を分解する",
    title_en: "Breaking down 'Fruity'",
    body_ja: "「フルーティー」だけでは広すぎます。ベリー系か柑橘系か、生のフルーツかドライフルーツか。具体的な果物名を挙げると、味の共有がぐっと正確になります。",
    body_en: "Being specific matters: berry or citrus? Fresh or dried? Naming a specific fruit makes flavor communication much more precise.",
    sources: [
      { title: "SCA Coffee Taster's Flavor Wheel", url: "https://sca.coffee/research/coffee-tasters-flavor-wheel" },
    ],
  },
  {
    tip_id: "tip-floral",
    scope: "category",
    target_id: "floral",
    title_ja: "フローラルを感じる温度帯",
    title_en: "Temperature for floral notes",
    body_ja: "花の香りは温度が下がるとき（60〜40℃あたり）に最も際立ちます。カッピングでは冷める過程を見逃さないようにしましょう。",
    body_en: "Floral aromas are most prominent as coffee cools (around 60-40°C). During cupping, don't miss the cooling phase.",
    sources: [
      { title: "SCA Cupping Protocols", url: "https://sca.coffee/research/protocols-best-practices" },
    ],
  },
  {
    tip_id: "tip-sweet",
    scope: "category",
    target_id: "sweet",
    title_ja: "甘さは「味」と「香り」の両方にある",
    title_en: "Sweetness exists in both taste and aroma",
    body_ja: "舌で感じる甘味と、キャラメルやバニラのような甘い香りは別です。Sweetカテゴリでは主に「甘い香り」のニュアンスを扱います。",
    body_en: "Tongue-perceived sweetness and sweet aromas (caramel, vanilla) are different. This category primarily addresses sweet aromatic nuances.",
    sources: [
      { title: "WCR Sensory Lexicon", url: "https://worldcoffeeresearch.org/resources/sensory-lexicon" },
    ],
  },
  {
    tip_id: "tip-nutty",
    scope: "category",
    target_id: "nutty-chocolaty",
    title_ja: "ナッツとチョコは焙煎由来が多い",
    title_en: "Nutty & chocolate notes often come from roasting",
    body_ja: "メイラード反応による香ばしさがナッツやチョコレートのフレーバーを生みます。焙煎度を深くするほど強まる傾向があります。",
    body_en: "Maillard reaction creates nutty and chocolaty flavors. These tend to intensify with darker roasts.",
    sources: [
      { title: "WCR Sensory Lexicon", url: "https://worldcoffeeresearch.org/resources/sensory-lexicon" },
    ],
  },
  {
    tip_id: "tip-roasted",
    scope: "category",
    target_id: "roasted",
    title_ja: "焙煎フレーバーとディフェクトの境界",
    title_en: "Roast flavor vs. defect boundary",
    body_ja: "トーストやモルトは好ましい焙煎由来のフレーバーですが、チャー（焦げ）やスモークが強すぎると欠点（Baked/Scorched）と評価されることもあります。",
    body_en: "Toast and malt are desirable roast flavors, but excessive char or smoke can be evaluated as defects (Baked/Scorched).",
    sources: [
      { title: "SCA Cupping Protocols", url: "https://sca.coffee/research/protocols-best-practices" },
    ],
  },
  {
    tip_id: "tip-spices",
    scope: "category",
    target_id: "spices",
    title_ja: "産地特有のスパイス感",
    title_en: "Origin-specific spice notes",
    body_ja: "エチオピアのシナモン感やスマトラのカルダモン的なスパイシーさなど、産地の土壌や品種がスパイスの印象を左右します。",
    body_en: "Ethiopian cinnamon notes, Sumatran cardamom spiciness — terroir and variety influence spice impressions.",
    sources: [
      { title: "WCR Sensory Lexicon", url: "https://worldcoffeeresearch.org/resources/sensory-lexicon" },
    ],
  },
  {
    tip_id: "tip-green",
    scope: "category",
    target_id: "green-vegetative",
    title_ja: "グリーンは未熟？とは限らない",
    title_en: "Green doesn't always mean underripe",
    body_ja: "ハーブやグリーンティーの印象は好ましいグリーンです。一方、ピーナッツの皮や生っぽい青さは未発達の兆候。文脈で評価が分かれます。",
    body_en: "Herbal and green tea notes are positive. Raw, peanuty greenness can signal underdevelopment. Context matters.",
    sources: [
      { title: "WCR Sensory Lexicon", url: "https://worldcoffeeresearch.org/resources/sensory-lexicon" },
    ],
  },
  {
    tip_id: "tip-sour",
    scope: "category",
    target_id: "sour-fermented",
    title_ja: "良い酸味と悪い酸味",
    title_en: "Good acidity vs. bad sourness",
    body_ja: "クエン酸やリンゴ酸のような明るい酸は好ましい「Acidity」。酢酸や過発酵による酸っぱさは欠点の「Sour」。温度変化で感じ方が変わるので冷めるまで評価しましょう。",
    body_en: "Bright citric and malic acids are desirable 'Acidity'. Acetic or over-fermented sourness is a defect. Evaluate as coffee cools.",
    sources: [
      { title: "SCA Coffee Taster's Flavor Wheel", url: "https://sca.coffee/research/coffee-tasters-flavor-wheel" },
    ],
  },
];
