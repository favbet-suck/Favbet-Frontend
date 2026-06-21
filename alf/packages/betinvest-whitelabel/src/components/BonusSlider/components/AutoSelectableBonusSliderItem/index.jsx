import { forwardRef, memo, useCallback } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { BONUS_SLIDER_BONUS_TYPES } from '@namespace/bonuses';
import { BonusSliderItemDescription } from './components/BonusSliderItemDescription';

import styles from './index.module.css';

export const AutoSelectableBonusSliderItem = memo(
  forwardRef(({ bonus, onClick, isSelected, selectedDepositCurrency }, ref) => {
    const { type, bonusId, isSelectedDeposit } = bonus;
    const isCRMBonus =
      type === BONUS_SLIDER_BONUS_TYPES.FREE_SPIN ||
      type === BONUS_SLIDER_BONUS_TYPES.CASHBACK ||
      type === BONUS_SLIDER_BONUS_TYPES.FUNDS;

    const onBonusClick = useCallback(() => {
      if (!isCRMBonus) {
        onClick({ bonusId, type, isSelectedDeposit });
      }
    }, [bonusId, isCRMBonus, isSelectedDeposit, onClick, type]);

    return (
      <Box
        ref={ref}
        className={clsx(
          styles.itemContainer,
          styles[type],
          isSelected ? styles.active : styles.unavailable
        )}
        justify="start"
        onClick={onBonusClick}
        direction="column"
        style={{
          backgroundImage: `url(/images/bonuses/depositBonuses/${type}.png)`
        }}
      >
        <BonusSliderItemDescription
          bonus={bonus}
          selectedDepositCurrency={selectedDepositCurrency}
          isAutoSelectableBonus={true}
        />
      </Box>
    );
  })
);
