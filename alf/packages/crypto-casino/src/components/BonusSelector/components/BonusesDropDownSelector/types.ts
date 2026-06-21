import {
  BONUS_SLIDER_BONUS_TYPES,
  BonusDetailItem,
  BonusTypesKeys
} from '@namespace/bonuses';

export type DefaultBonusType = {
  id: typeof BONUS_SLIDER_BONUS_TYPES.DEFAULT;
  title: string;
  icon: string;
};

export type BonusType = {
  id: number;
  title: string;
  currency: string;
  type: BonusTypesKeys;
  details: (BonusDetailItem & { isDisplay: boolean })[];
  labels: ('sportsbook' | 'casino')[];
  icon: string;
};

export type BonusDropdownItemType = DefaultBonusType | BonusType;
