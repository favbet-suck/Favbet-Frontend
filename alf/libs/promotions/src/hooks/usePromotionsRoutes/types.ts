type TagItem = {
  itemId: string;
  userSegments: string[];
};

type TagCategory = {
  categoryNameTranslationKey: string;
  categoryName: string;
  list: Record<string, TagItem>;
  userSegments: string[];
};

export type EnabledPromoTypes = string[];
export type EnabledTags = Record<string, TagCategory>;
export type ValidTags = TagCategory[];
