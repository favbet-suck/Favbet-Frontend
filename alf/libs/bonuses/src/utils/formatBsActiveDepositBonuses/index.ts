import { TFunction } from '@namespace/i18n';
import {
  ACCENT_COLOR_TYPE_BY_BONUS,
  BONUS_SLIDER_BONUS_TYPES,
  BONUSES_TYPES_FOR_IMAGES,
  PREWAGER_BONUS_TYPE
} from '../../constants';
import { BsBonusType, NormalizedBsDepositBonus } from '../../types';

export const formatBsActiveDepositBonuses = (
  bonuses: BsBonusType[],
  t: TFunction
): NormalizedBsDepositBonus[] =>
  bonuses?.map((bonus) => ({
    ...bonus,
    bonusModelId: bonus.campaignId,
    isBsBonus: true,
    bonusServiceBetType: bonus?.type,
    type: BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM,
    imageColorAccent:
      bonus.bonusType === PREWAGER_BONUS_TYPE
        ? ACCENT_COLOR_TYPE_BY_BONUS[BONUSES_TYPES_FOR_IMAGES.BS_PWB_BONUS]
        : ACCENT_COLOR_TYPE_BY_BONUS[BONUSES_TYPES_FOR_IMAGES.BS_PWS_BONUS],
    fullBonusTitle: t(
      `content.bonus.template.name.bs.${bonus.campaignId}`,
      bonus.campaignName
    )
  }));
