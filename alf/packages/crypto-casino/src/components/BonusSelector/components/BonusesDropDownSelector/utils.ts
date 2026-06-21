import { BONUS_SLIDER_BONUS_TYPES } from '@namespace/bonuses';
import { type BonusDropdownItemType, type DefaultBonusType } from './types';

export const isDefaultBonus = (
  item: BonusDropdownItemType
): item is DefaultBonusType => item.id === BONUS_SLIDER_BONUS_TYPES.DEFAULT;
