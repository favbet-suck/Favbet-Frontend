import { useEffect, useMemo, useState } from 'react';
import { isEmpty, isNil } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import {
  BONUS_SLIDER_BONUS_TYPES,
  getIsCRMBonus,
  getOutputBetType,
  useBonusTitleFormatter
} from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { BONUS_LABELS_BY_BET_TYPE } from '../../libs/bonuses/constants';
import { getBonusIcon } from '../../utils/getBonusIcon';
import { BonusesDropDownSelector } from './components/BonusesDropDownSelector';
import { defaultDropdownBonusItem } from './components/BonusesDropDownSelector/constants';
import { useSortBonuses } from './hooks/useSortBonuses';
import { sortFSByAscendingOrder } from './utils/sortFSByAscendingOrder';

import styles from './index.module.css';

export const BonusSelector = ({
  normalizedBsBonuses = [],
  normalizedCashbackBonuses = [],
  normalizedFreeSpinBonuses = [],
  handleBonusClick,
  activeBonusSystemBonusId,
  selectedDepositCurrency
}) => {
  const { t } = useI18n();
  const { isAfterRegistration = false } = useSearchParams();
  const [isAutoSelectFired, setIsAutoSelectFired] = useState(false);

  const formatTitle = useBonusTitleFormatter();

  const isShowNormalizedBonuses = normalizedBsBonuses.length > 0;

  const sortedBonuses = useSortBonuses({
    bonuses: normalizedBsBonuses,
    selectedDepositCurrency
  });

  const filteredCashbackBonuses = normalizedCashbackBonuses.filter(
    (bonus) => !isNil(bonus.incomeDepositMin)
  );

  const sortedAutoSelectedBonuses = useSortBonuses({
    bonuses: [
      ...filteredCashbackBonuses,
      ...sortFSByAscendingOrder(normalizedFreeSpinBonuses)
    ],
    selectedDepositCurrency
  });

  const bonusesDropdownData = useMemo(
    () => [
      ...sortedBonuses.map((bonus) => {
        const betType = getOutputBetType(bonus.outputBetType);
        const labelsByType = betType
          ? BONUS_LABELS_BY_BET_TYPE[betType]
          : undefined;

        const title = formatTitle(bonus);

        return {
          id: bonus.bonusId,
          title,
          details: bonus.bonusDetailsList || [],
          type: bonus.type,
          labels:
            bonus.bonusServiceBetType ||
            labelsByType ||
            (bonus.sportsbookType?.length > 0
              ? BONUS_LABELS_BY_BET_TYPE.sports
              : BONUS_LABELS_BY_BET_TYPE.casino),
          icon: getBonusIcon({ bonus })
        };
      }),
      defaultDropdownBonusItem
    ],
    [sortedBonuses, formatTitle]
  );

  const autoSelectedBonusesDropdownData = useMemo(
    () =>
      sortedAutoSelectedBonuses.map((bonus) => ({
        id: bonus.freespinId || bonus.bonusId,
        title: bonus.freespinName || bonus.bonusName,
        details: bonus.bonusDetailsList || [],
        type: bonus.type,
        icon: getBonusIcon({ bonus })
      })),
    [sortedAutoSelectedBonuses]
  );

  useEffect(() => {
    const bonusesWODefaultAndCRM = sortedBonuses.filter(
      (bonus) =>
        bonus.type !== BONUS_SLIDER_BONUS_TYPES.DEFAULT && !getIsCRMBonus(bonus)
    );
    const isSomeSelectedDeposit = sortedBonuses.find(
      (bonus) => bonus.isSelectedDeposit
    );
    if (
      bonusesWODefaultAndCRM.length > 0 &&
      isAfterRegistration &&
      !isSomeSelectedDeposit && // in case if user reloaded page or opened it directly with isAfterRegistration query
      !isAutoSelectFired
    ) {
      setIsAutoSelectFired(true);
      handleBonusClick({
        bonusId: bonusesWODefaultAndCRM[0].bonusId,
        type: bonusesWODefaultAndCRM[0].type
      });
    }
  }, [handleBonusClick, isAfterRegistration, sortedBonuses, isAutoSelectFired]);

  if (!isShowNormalizedBonuses && isEmpty(sortedAutoSelectedBonuses)) {
    return null;
  }

  return (
    <Box direction="column" gap="s">
      <AText breed="R" size="m" color="input_txt">
        {t('web.personaloffice.deposit.bonuses.active')}
      </AText>
      <Box className={styles.bonusesContentWrapper}>
        {isShowNormalizedBonuses && (
          <BonusesDropDownSelector
            bonuses={bonusesDropdownData}
            activeBonusId={activeBonusSystemBonusId}
            onChange={handleBonusClick}
          />
        )}
        {!isEmpty(sortedAutoSelectedBonuses) && (
          <>
            {isShowNormalizedBonuses && (
              <AText
                breed="RU"
                size="3xl"
                align="center"
                color="input_txt"
                className={styles.bonusesSeparator}
              >
                +
              </AText>
            )}
            <BonusesDropDownSelector
              bonuses={autoSelectedBonusesDropdownData}
              activeBonusId={autoSelectedBonusesDropdownData[0]?.id}
              bonusType="autoSelectable"
            />
          </>
        )}
      </Box>
    </Box>
  );
};
