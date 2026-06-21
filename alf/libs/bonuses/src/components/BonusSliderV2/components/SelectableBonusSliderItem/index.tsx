/* eslint-disable react/no-unused-prop-types */
import { ForwardedRef, forwardRef, memo, useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import {
  BONUS_SLIDER_BONUS_TYPES,
  PWS_BONUS_TYPE
} from '../../../../constants';
import { useBonusImageUrl } from '../../../../hooks/useBonusImageUrl';
import { NormalizedBsDepositBonus } from '../../../../types';
import { getDepositRangeForCurrency } from '../../../../utils/getDepositRangeForCurrency';
import { BonusSliderItemCheckbox } from '../BonusSliderItemCheckbox';
import { BonusSliderItemDescription } from '../BonusSliderItemDescription';

import styles from './index.module.css';

const { FREE_SPIN, CASHBACK, FUNDS, DEFAULT } = BONUS_SLIDER_BONUS_TYPES;

type DefaultSelectableBonus = {
  bonusName: string;
  type: 'default';
  bonusId?: undefined;
  isSelectedDeposit?: false;
  triggerSettings?: null;
};
type SelectableBonusType = DefaultSelectableBonus | NormalizedBsDepositBonus;
type SelectableBonusSliderItemProps = {
  bonus: SelectableBonusType;
  bonusType?: string;
  activeBonusId?: number | null;
  onClick: (args: {
    bonusId?: number;
    type: string;
    isSelectedDeposit?: boolean;
  }) => void;
  userCurrency: string;
  depositAmount: number;
  withCheckbox?: boolean;
};

const isDefaultSelectableBonus = (
  bonus: SelectableBonusType
): bonus is DefaultSelectableBonus =>
  bonus.type === BONUS_SLIDER_BONUS_TYPES.DEFAULT;

type DefaultSelectableBonusSliderItemProps = Omit<
  SelectableBonusSliderItemProps,
  'bonus'
> & {
  bonus: DefaultSelectableBonus;
};

const DefaultSelectableBonusSliderItem = forwardRef(
  (
    {
      bonus,
      activeBonusId,
      onClick,
      userCurrency
    }: DefaultSelectableBonusSliderItemProps,
    ref: ForwardedRef<HTMLDivElement>
  ) => {
    const { type, bonusId, isSelectedDeposit } = bonus;

    return (
      <Box
        ref={ref}
        className={clsx(
          styles.itemContainer,
          styles[type],
          !activeBonusId && styles.active
        )}
        justify="start"
        onClick={() =>
          onClick({
            bonusId,
            type,
            isSelectedDeposit: Boolean(isSelectedDeposit)
          })
        }
        direction="column"
        style={{
          backgroundImage: `url(/images/bonuses/depositBonuses/selectable/${type}.png)`
        }}
      >
        <BonusSliderItemDescription bonus={bonus} userCurrency={userCurrency} />
      </Box>
    );
  }
);

type BsSelectableBonusSliderItemProps = Omit<
  SelectableBonusSliderItemProps,
  'bonus'
> & {
  bonus: NormalizedBsDepositBonus;
};

const BsSelectableBonusSliderItem = forwardRef(
  (
    {
      bonus,
      bonusType,
      activeBonusId,
      onClick,
      userCurrency,
      depositAmount,
      withCheckbox
    }: BsSelectableBonusSliderItemProps,
    ref: ForwardedRef<HTMLDivElement>
  ) => {
    const { type, bonusId, isSelectedDeposit } = bonus;
    const { minDeposit, maxDeposit } = getDepositRangeForCurrency(
      bonus,
      userCurrency
    );
    const isBonusSelectable =
      type === DEFAULT ||
      (depositAmount >= minDeposit && depositAmount <= maxDeposit);
    const isCRMBonus =
      type === FREE_SPIN || type === CASHBACK || type === FUNDS;
    const isShowOutline =
      (type === DEFAULT && !activeBonusId) || isSelectedDeposit;
    const isErrorOutline = !isBonusSelectable && isShowOutline;
    const isPwsBonus =
      bonusType === PWS_BONUS_TYPE &&
      type === BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM;
    const actualType = isPwsBonus ? BONUS_SLIDER_BONUS_TYPES.FREE_SPIN : type;
    const oldImageUrl = `/images/bonuses/depositBonuses/selectable/${actualType}.png`;
    const { accentImageUrl: imageUrl } = useBonusImageUrl(bonus, oldImageUrl);
    const backgroundImage = `url(${imageUrl})`;

    const onBonusClick = useCallback(() => {
      if (!isCRMBonus && !isSelectedDeposit) {
        onClick({
          bonusId,
          type,
          isSelectedDeposit: Boolean(isSelectedDeposit)
        });
      }
    }, [bonusId, isCRMBonus, isSelectedDeposit, onClick, type]);

    return (
      <Box
        ref={ref}
        className={clsx(
          styles.itemContainer,
          styles[actualType],
          isShowOutline && styles.active,
          isBonusSelectable && styles.hover,
          !isBonusSelectable && styles.unavailable,
          isErrorOutline && styles.activeError
        )}
        justify="start"
        onClick={onBonusClick}
        direction="column"
        style={{
          backgroundImage
        }}
      >
        <BonusSliderItemDescription bonus={bonus} userCurrency={userCurrency} />
        {withCheckbox && (
          <Box justify="between" align="end">
            <BonusSliderItemCheckbox
              className={styles.checkbox}
              isErrorOutline={isErrorOutline}
              isShowOutline={isShowOutline}
            />

            <Box padding="0 s s s">
              <AText
                size="3xl"
                color="tag_bg_2"
                className={styles.selectableBonusMinDeposit}
              >
                {minDeposit}
              </AText>
            </Box>
          </Box>
        )}
      </Box>
    );
  }
);

export const SelectableBonusSliderItem = memo(
  forwardRef(
    (
      props: SelectableBonusSliderItemProps,
      ref: ForwardedRef<HTMLDivElement>
    ) => {
      if (isDefaultSelectableBonus(props.bonus)) {
        return (
          <DefaultSelectableBonusSliderItem
            bonus={props.bonus}
            bonusType={props.bonusType}
            activeBonusId={props.activeBonusId}
            onClick={props.onClick}
            userCurrency={props.userCurrency}
            depositAmount={props.depositAmount}
            withCheckbox={props.withCheckbox}
            ref={ref}
          />
        );
      }

      return (
        <BsSelectableBonusSliderItem
          bonus={props.bonus}
          bonusType={props.bonusType}
          activeBonusId={props.activeBonusId}
          onClick={props.onClick}
          userCurrency={props.userCurrency}
          depositAmount={props.depositAmount}
          withCheckbox={props.withCheckbox}
          ref={ref}
        />
      );
    }
  )
);
