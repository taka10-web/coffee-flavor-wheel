export interface FlavorNode {
  id: string;
  level: 1 | 2 | 3;
  parent_id: string | null;
  name_ja: string;
  name_en: string;
  synonyms: string[];
  description?: string;
  color?: string;
  refs?: Reference[];
}

export interface Reference {
  title: string;
  url: string;
}

export interface Tip {
  tip_id: string;
  scope: "global" | "category" | "flavor";
  target_id?: string;
  title_ja: string;
  title_en: string;
  body_ja: string;
  body_en: string;
  sources: Reference[];
}
