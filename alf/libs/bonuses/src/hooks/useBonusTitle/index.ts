import { useCallback } from 'react';
import { useI18n } from '@namespace/i18n';
import { SPLIT_BONUS_STATES } from '../../constants';
import {
  type BonusSystemStateKeys,
  type NormalizedBsBonusType,
  type NormalizedBsWagerBonusType
} from '../../types';
import { formatBonusTitleByRegex } from '../../utils/formatBonusTitleByRegex';

type ExpectedBonusType =
  | Partial<NormalizedBsBonusType>
  | (NormalizedBsWagerBonusType & { currency: string });

export const useBonusTitle = (
  bonus: ExpectedBonusType,
  customTitle?: string
) => {
  const titleFormatter = useBonusTitleFormatter();
  return titleFormatter(bonus, customTitle);
};

export const useBonusTitleFormatter = () => {
  const { t } = useI18n();

  return useCallback(
    (bonus: ExpectedBonusType, customTitle?: string) => {
      if (bonus?.isSplitBsBonus) {
        const { maxBonusAmount, currency } = bonus || {};

        const freeSpinsCount = bonus.splitBonusFreeSpinsCount ?? '';
        const translationKey = bonus.splitBonusTranslationKey ?? '';

        const isPotential = SPLIT_BONUS_STATES.includes(
          bonus.status as BonusSystemStateKeys
        );

        const bonusTitle = isPotential
          ? t(`${translationKey}.potential`, [
              maxBonusAmount,
              currency,
              freeSpinsCount
            ])
          : t(translationKey, [maxBonusAmount, currency, freeSpinsCount]);

        return bonusTitle;
      }

      const title = formatBonusTitleByRegex(bonus, t, customTitle);

      return title;
    },
    [t]
  );
};
