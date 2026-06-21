/* eslint-disable react/no-unused-prop-types */
import { ForwardedRef, forwardRef, memo, useCallback } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { BONUS_SLIDER_BONUS_TYPES } from '../../../../constants';
import { useBonusImageUrl } from '../../../../hooks/useBonusImageUrl';
import { NormalizedCrmDepositFreeSpinBonus } from '../../../../types';
import { BonusSliderItemDescription } from '../BonusSliderItemDescription';

import styles from './index.module.css';

const { FREE_SPIN, CASHBACK, FUNDS } = BONUS_SLIDER_BONUS_TYPES;

type AutoSelectableBonusSliderItemProps = {
  bonus: NormalizedCrmDepositFreeSpinBonus;
  onClick: (args: {
    bonusId?: number;
    type: string;
    isSelectedDeposit?: boolean;
  }) => void;
  userCurrency: string;
  isSelected?: boolean;
};

export const AutoSelectableBonusSliderItem = memo(
  forwardRef(
    (
      {
        bonus,
        onClick,
        userCurrency,
        isSelected
      }: AutoSelectableBonusSliderItemProps,
      ref: ForwardedRef<HTMLDivElement>
    ) => {
      const { type, bonusId, isSelectedDeposit } = bonus;

      const isCRMBonus =
        type === FREE_SPIN || type === CASHBACK || type === FUNDS;

      const onBonusClick = useCallback(() => {
        if (!isCRMBonus) {
          onClick({
            bonusId,
            type,
            isSelectedDeposit: Boolean(isSelectedDeposit)
          });
        }
      }, [bonusId, isCRMBonus, isSelectedDeposit, onClick, type]);
      const oldImageUrl = `/images/bonuses/depositBonuses/autoselectable/${type}.png`;

      const { accentImageUrl: imageUrl } = useBonusImageUrl(bonus, oldImageUrl);
      const backgroundImage = `url(${imageUrl})`;

      return (
        <Box
          ref={ref}
          className={clsx(
            styles.itemContainer,
            styles[type],
            isSelected && styles.active,
            !isSelected && styles.unavailable
          )}
          justify="start"
          onClick={onBonusClick}
          direction="column"
          style={{
            backgroundImage
          }}
        >
          <BonusSliderItemDescription
            bonus={bonus}
            userCurrency={userCurrency}
            isAutoSelectableBonus={true}
          />
        </Box>
      );
    }
  )
);
