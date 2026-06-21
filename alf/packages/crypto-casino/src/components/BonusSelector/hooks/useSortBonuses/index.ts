import { useMemo } from 'react';
import {
  BONUS_SLIDER_BONUS_TYPES,
  CrmFreeSpinBonusType,
  NormalizedBsBonusType
} from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';

type DefaultBonusType = {
  bonusName: string;
  type: string;
  triggerSettings: undefined;
  bonusId: number;
};

export type BonusesToSort =
  | NormalizedBsBonusType
  | CrmFreeSpinBonusType
  | DefaultBonusType;

export const isFreeSpinBonus = (
  item: BonusesToSort
): item is CrmFreeSpinBonusType =>
  'freespinName' in item && typeof item.freespinName === 'string';

const getDepositRangeForCurrency = (
  bonus: NormalizedBsBonusType | DefaultBonusType
) => {
  const { currency } = bonus.triggerSettings || {};
  const { currency: bonusCurrency } = currency || {};
  return { bonusCurrency };
};

const getPriority = (order: string[], name?: string) => {
  const index = order.findIndex((keyword) =>
    (name || '').toLowerCase().includes(keyword)
  );

  return index === -1 ? order.length : index;
};

export const useSortBonuses = ({
  bonuses,
  selectedDepositCurrency
}: {
  bonuses: BonusesToSort[];
  selectedDepositCurrency: string;
}) => {
  const { language } = useI18n();
  const { depositBonusesSorting = {} } = useOtherSettings();

  const sortingOrderByName = useMemo(
    () =>
      (
        (depositBonusesSorting[language] ||
          depositBonusesSorting.en ||
          []) as string[]
      ).map((name) => name.toLowerCase()),
    [depositBonusesSorting, language]
  );

  const sortedBonuses = useMemo(
    () =>
      bonuses.sort((bonus1, bonus2) => {
        if (bonus1.type === BONUS_SLIDER_BONUS_TYPES.DEFAULT) {
          return 1;
        }
        if (bonus2.type === BONUS_SLIDER_BONUS_TYPES.DEFAULT) {
          return -1;
        }

        const priorityDiff =
          getPriority(
            sortingOrderByName,
            (bonus1 as NormalizedBsBonusType).bonusName ||
              (bonus1 as CrmFreeSpinBonusType).freespinName
          ) -
          getPriority(
            sortingOrderByName,
            (bonus2 as NormalizedBsBonusType).bonusName ||
              (bonus2 as CrmFreeSpinBonusType).freespinName
          );

        if (priorityDiff !== 0) {
          return priorityDiff;
        }

        if (isFreeSpinBonus(bonus1) || isFreeSpinBonus(bonus2)) {
          return 0;
        }

        const { bonusCurrency: currencyBonus1 } = getDepositRangeForCurrency(
          bonus1 as NormalizedBsBonusType
        );

        const { bonusCurrency: currencyBonus2 } = getDepositRangeForCurrency(
          bonus2 as NormalizedBsBonusType
        );

        if (
          currencyBonus1 === selectedDepositCurrency &&
          currencyBonus2 !== selectedDepositCurrency
        ) {
          return -1;
        }

        if (
          currencyBonus1 !== selectedDepositCurrency &&
          currencyBonus2 === selectedDepositCurrency
        ) {
          return 1;
        }

        return bonus2.bonusId - bonus1.bonusId;
      }),
    [selectedDepositCurrency, bonuses, sortingOrderByName]
  );

  return sortedBonuses;
};
