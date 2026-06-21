import type {
  CategoryId,
  CountryId,
  EntityNode,
  Lang,
  ServiceId,
  SportId
} from './base';

export type Category = {
  categoryId: CategoryId;
  categoryIsSummaries?: boolean | null;
  categoryName: string;
  categoryWeigh: number;
  countryId: CountryId;
  eventCount: number;
  sportId: SportId;
};

export type CategoryNode = EntityNode<CategoryId, Category>;

export type CategoriesIdsBySportId = {
  [sportKey in SportId]: {
    [key in ServiceId]: CategoryId[];
  };
};

export type CategoriesBySportId = {
  [key in SportId]: {
    lang: Lang;
    normalizedCategories: Partial<Record<ServiceId, CategoryNode>>;
  };
};

export type MixedCategory = Category & {
  sportSlug: string | number;
  sportName: string;
  sportId: SportId;
};

export type MaybeCategory = Category | Record<string, undefined>;
