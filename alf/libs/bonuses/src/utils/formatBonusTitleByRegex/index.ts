import { testRegex } from '@namespace/helpers';
import { TFunction } from '@namespace/i18n';
import { PREWAGER_BONUS_TYPE, UP_TO_REGEX } from '../../constants';

type BonusTitleData = {
  maxBonusAmount?: number | string | null;
  currency?: string | null;
  bonusName?: string;
  bonusType?: string;
  bonusId?: number | string;
};

export const formatBonusTitleByRegex = (
  bonus: BonusTitleData | null | undefined,
  t: TFunction,
  customTitle?: string
) => {
  if (!bonus) {
    return customTitle || '';
  }

  const {
    maxBonusAmount,
    currency,
    bonusName,
    bonusType,
    bonusId: id
  } = bonus || {};

  let title =
    customTitle ||
    t(
      `content.bonus.template.name.${
        bonusType === PREWAGER_BONUS_TYPE ? 'bs.' : ''
      }${id}`,
      bonusName
    );

  // Check if title ends with "up to" and append bonus max sum and currency
  if (maxBonusAmount && currency && testRegex(UP_TO_REGEX, title)) {
    title = `${title} ${maxBonusAmount} ${currency}`;
  }

  return title;
};
