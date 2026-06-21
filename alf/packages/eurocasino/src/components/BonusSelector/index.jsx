import { AText, Box } from '@alf/uikit';
import { BONUS_SLIDER_BONUS_TYPES } from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';
import { defaultDropdownBonusItem } from './BonusesDropDownSelector/constants';
import { BonusesDropDownSelector } from './BonusesDropDownSelector';
import { useAutoSelectPostRegBonus } from './useAutoSelectPostRegBonus';
import { useNormalizedBonuses } from './useNormalizedBonuses';
import { sortBonusesByAscendingOrder, sortFSByAscendingOrder } from './utils';

import styles from './index.module.css';

const BonusSelector = ({
  bonusesByType = {},
  handleBonusClick,
  activeBonusSystemBonusId,
  userCurrency,
  depositAmount,
  isCrypto
}) => {
  const { t } = useI18n();
  const { selectableBonuses, autoSelectableBonuses } = useNormalizedBonuses({
    bonusesByType,
    userCurrency
  });

  useAutoSelectPostRegBonus({
    selectableBonuses,
    activeBonusSystemBonusId,
    handleBonusClick
  });

  const { freeSpinsBonuses = [] } = autoSelectableBonuses || {};

  const sortedNonDefaultBonuses = sortBonusesByAscendingOrder(
    selectableBonuses,
    userCurrency
  );
  const sortedSelectableBonuses = [
    ...sortedNonDefaultBonuses,
    defaultDropdownBonusItem
  ];
  const sortedFreeSpinsBonuses = sortFSByAscendingOrder(freeSpinsBonuses);

  const activeFreeSpinBonus = sortedFreeSpinsBonuses.find(
    (bonus) =>
      depositAmount >= Number(bonus.incomeDepositMin) &&
      depositAmount <= Number(bonus.incomeDepositMax)
  );
  const activeFreeSpinBonusId = activeFreeSpinBonus?.freespinId;

  const activeSelectableBonusId = activeBonusSystemBonusId
    ? sortedSelectableBonuses.find((b) => b.isSelectedDeposit)?.bonusId
    : BONUS_SLIDER_BONUS_TYPES.DEFAULT;

  return (
    <Box direction="column" gap="s" top="m">
      <Box gap="s" align="center">
        <AText breed="R" size="m" color="input_txt">
          {t('web.personaloffice.deposit.bonuses.active')}
        </AText>
        <Box
          className={styles.bonusesCounter}
          padding="xxs"
          align="center"
          justify="center"
        >
          <AText breed="B" size="s" color="txt_color_1">
            {sortedNonDefaultBonuses?.length}
          </AText>
        </Box>
      </Box>
      <Box className={styles.bonusesContentWrapper}>
        <BonusesDropDownSelector
          bonuses={sortedSelectableBonuses}
          activeBonusId={activeSelectableBonusId}
          onChange={handleBonusClick}
          userCurrency={userCurrency}
          depositAmount={depositAmount}
          isAutoSelectable={false}
        />
        {sortedFreeSpinsBonuses?.length > 1 && (
          <>
            <AText
              size="xl"
              align="center"
              color="input_txt"
              className={styles.bonusesSeparator}
            >
              +
            </AText>
            <BonusesDropDownSelector
              bonuses={sortedFreeSpinsBonuses}
              activeBonusId={
                isCrypto
                  ? sortedFreeSpinsBonuses[0]?.freespinId
                  : activeFreeSpinBonusId
              }
              onChange={handleBonusClick}
              userCurrency={userCurrency}
              depositAmount={depositAmount}
              isAutoSelectable={true}
            />
          </>
        )}
      </Box>
    </Box>
  );
};

export default BonusSelector;
