import { SettingsPerCurrency } from '@namespace/promotions/src/utils/types';

export type PromoId = string | null;

type PromotionPageItem = {
  item: string;
  snippetId?: string;
};

type Promotion = {
  promoId: string;
  defaultDescriptionSnippetId?: string;
  settingsPerCurrency?: SettingsPerCurrency[];
  promotionPageItems?: PromotionPageItem[];
};

export type PromotionsData = Promotion[] | null;
