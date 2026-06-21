import { useCallback } from 'react';
import clsx from 'clsx';
import { Box, Radio } from '@alf/uikit';
import {
  BONUS_SLIDER_BONUS_TYPES,
  PWS_BONUS_TYPE,
  useDepositBonusCardContent
} from '@namespace/bonuses';
import { getDepositRangeForCurrency } from '../utils';
import { BonusDetails } from './BonusItem/BonusDetails';
import { BonusText } from './BonusItem/BonusText';

import styles from './index.module.css';

export const SelectableBonusDropdownItem = ({
  bonus,
  userCurrency,
  depositAmount,
  onClick,
  isActive,
  isInDropdownHeader = false
}) => {
  const { type, bonusId, isSelectedDeposit, bonusType } = bonus;
  const isDefaultBonus = type === BONUS_SLIDER_BONUS_TYPES.DEFAULT;

  const { minDeposit, maxDeposit } = getDepositRangeForCurrency(
    bonus,
    userCurrency
  );
  // TODO: there is now logic duplicated regarding error outline / is bonus selectable here with BonusesDropDownSelector. check if can juts pass here the props
  const isBonusSelectable =
    isDefaultBonus ||
    (depositAmount >= minDeposit && depositAmount <= maxDeposit) ||
    depositAmount === undefined; // crypto dep methods don't have amount input at all
  const isErrorOutline = isSelectedDeposit && !isBonusSelectable;

  const isCRMBonus =
    type === BONUS_SLIDER_BONUS_TYPES.FREE_SPIN ||
    type === BONUS_SLIDER_BONUS_TYPES.CASHBACK ||
    type === BONUS_SLIDER_BONUS_TYPES.FUNDS;

  const bonusCardContent = useDepositBonusCardContent({
    bonus,
    userCurrency,
    isShowCurrency: true
  });

  const isPwsBonus =
    bonusType === PWS_BONUS_TYPE &&
    type === BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM;

  // eslint-disable-next-line no-nested-ternary
  const bonusImageName = isDefaultBonus
    ? 'default'
    : isPwsBonus
      ? 'freespin'
      : 'funds';

  const oldImageUrl = `/images/bonuses/depositBonuses/selectable/${bonusImageName}.png`;
  const icon = oldImageUrl;

  const onBonusClick = useCallback(() => {
    if (!isCRMBonus && !isSelectedDeposit) {
      onClick?.({
        bonusId,
        type,
        isSelectedDeposit,
        hasError: !isBonusSelectable
      });
    }
  }, [
    bonusId,
    isCRMBonus,
    isSelectedDeposit,
    onClick,
    type,
    isBonusSelectable
  ]);

  if (isInDropdownHeader) {
    return (
      <Box align="center" gap="s">
        <img
          src={icon}
          alt="bonus"
          className={clsx(styles.bonusImage, {
            [styles.noBonus]: isDefaultBonus
          })}
        />
        <BonusText
          bonusCardContent={bonusCardContent}
          isDefaultBonus={isDefaultBonus}
        />
      </Box>
    );
  }

  return (
    <>
      <Box
        className={clsx(styles.itemContent, {
          [styles.active]: isActive,
          [styles.errorOutline]: isErrorOutline,
          [styles.disabled]: !isBonusSelectable
        })}
        onClick={onBonusClick}
      >
        <Box className={styles.contentWrapper}>
          <Radio
            size="m"
            isActive={isActive}
            classNames={{
              radioClassName: styles.radio,
              wrapperClassName: styles.radioWrapper,
              activeLabelClassName: styles.radioWrapperChecked
            }}
            checked={isActive}
          />
          <BonusText
            bonusCardContent={bonusCardContent}
            isDefaultBonus={isDefaultBonus}
          />
        </Box>
        {!isDefaultBonus && (
          <BonusDetails
            bonus={bonus}
            isDisabled={!isBonusSelectable}
            hasError={isErrorOutline}
          />
        )}
      </Box>
    </>
  );
};
