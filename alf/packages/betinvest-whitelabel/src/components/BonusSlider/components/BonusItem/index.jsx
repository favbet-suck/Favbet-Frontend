import { forwardRef, memo, useCallback } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { BONUS_SLIDER_BONUS_TYPES } from '@namespace/bonuses';
import { BonusSliderItemDescription } from './components/BonusSliderItemDescription';

import styles from './index.module.css';

export const BonusItem = memo(
  forwardRef(
    (
      { bonus, activeBonusId, onClick, selectedDepositCurrency, sliderIndex },
      ref
    ) => {
      const { type, bonusId, isSelectedDeposit, currency } = bonus;

      const isBonusSelectable =
        type === BONUS_SLIDER_BONUS_TYPES.DEFAULT ||
        currency === selectedDepositCurrency;
      const isCRMBonus =
        type === BONUS_SLIDER_BONUS_TYPES.FREE_SPIN ||
        type === BONUS_SLIDER_BONUS_TYPES.CASHBACK ||
        type === BONUS_SLIDER_BONUS_TYPES.FUNDS;
      const isShowOutline =
        (type === BONUS_SLIDER_BONUS_TYPES.DEFAULT && !activeBonusId) ||
        isSelectedDeposit;
      const isErrorOutline = !isBonusSelectable && isShowOutline;

      const onBonusClick = useCallback(() => {
        if (!isCRMBonus && !isSelectedDeposit) {
          onClick({
            bonusId,
            type,
            isSelectedDeposit
          });
        }
      }, [bonusId, isCRMBonus, isSelectedDeposit, onClick, type]);

      return (
        <Box
          ref={ref}
          className={clsx(
            styles.itemContainer,
            styles[type],
            isShowOutline && !isErrorOutline && styles.active,
            isBonusSelectable && styles.hover,
            !isBonusSelectable && styles.unavailable,
            isErrorOutline && styles.activeError
          )}
          justify="start"
          onClick={!isBonusSelectable ? () => {} : onBonusClick}
          direction="column"
          style={{
            backgroundImage: `url(/images/bonuses/depositBonuses/${type}.png)`
          }}
        >
          <BonusSliderItemDescription
            bonus={bonus}
            sliderIndex={sliderIndex}
            isActive={isShowOutline}
          />
        </Box>
      );
    }
  )
);
