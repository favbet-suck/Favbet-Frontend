/* eslint-disable no-nested-ternary */
import { useCallback, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import {
  BONUS_SLIDER_BONUS_TYPES,
  useDepositBonusCardContent
} from '@namespace/bonuses';
import { Icon } from '@namespace/icons2';
import { DropdownCollapsibleContainer } from '../DropdownCollapsibleContainer';
import { getDepositRangeForCurrency } from '../utils';
import { BonusText } from './BonusItem/BonusText';
import { AutoSelectableBonusDropdownItem } from './AutoSelectableBonusDropdownItem';
import {
  defaultAutoSelectableBonusItem,
  defaultDropdownBonusItem
} from './constants';
import { SelectableBonusDropdownItem } from './SelectableBonusDropdownItem';

import styles from './index.module.css';

export const BonusesDropDownSelector = ({
  bonuses,
  activeBonusId,
  onChange,
  userCurrency,
  depositAmount,
  isAutoSelectable = false
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [localActiveBonusId, setLocalActiveBonusId] = useState(undefined);

  const isBonusListAvailable = bonuses.length > 1;

  const activeFreeSpinBonusId = useMemo(() => {
    if (!isAutoSelectable) {
      return undefined;
    }
    const activeBonus = bonuses.find(
      (bonus) =>
        depositAmount >= Number(bonus.incomeDepositMin) &&
        depositAmount <= Number(bonus.incomeDepositMax)
    );
    return activeBonus?.freespinId;
  }, [bonuses, depositAmount, isAutoSelectable]);

  const selectedBonus = useMemo(() => {
    if (!localActiveBonusId) {
      return null;
    }
    if (localActiveBonusId === BONUS_SLIDER_BONUS_TYPES.DEFAULT) {
      return bonuses.find(
        (bonus) => bonus.type === BONUS_SLIDER_BONUS_TYPES.DEFAULT
      );
    }
    return bonuses.find((bonus) => {
      const bonusId = isAutoSelectable ? bonus.freespinId : bonus.bonusId;
      return bonusId === localActiveBonusId;
    });
  }, [localActiveBonusId, bonuses, isAutoSelectable]);

  const bonusCardContent = useDepositBonusCardContent({
    bonus: selectedBonus || defaultDropdownBonusItem,
    userCurrency,
    isShowCurrency: true
  });

  const isSelectedDefaultBonus =
    selectedBonus?.type === BONUS_SLIDER_BONUS_TYPES.DEFAULT;

  const hasErrorOutline = useMemo(() => {
    if (!selectedBonus || isAutoSelectable) {
      return false;
    }
    const { type, isSelectedDeposit } = selectedBonus;
    const isDefaultBonus = type === BONUS_SLIDER_BONUS_TYPES.DEFAULT;

    if (!isSelectedDeposit) {
      return false;
    }

    const { minDeposit, maxDeposit } = getDepositRangeForCurrency(
      selectedBonus,
      userCurrency
    );
    const isBonusSelectable =
      isDefaultBonus ||
      (depositAmount >= minDeposit && depositAmount <= maxDeposit) ||
      depositAmount === undefined;

    return !isBonusSelectable;
  }, [selectedBonus, isAutoSelectable, userCurrency, depositAmount]);

  useEffect(() => {
    setLocalActiveBonusId(activeBonusId || BONUS_SLIDER_BONUS_TYPES.DEFAULT);
  }, [activeBonusId]);

  const handleSelectBonus = useCallback(
    (data) => {
      // Don't update localActiveBonusId if bonus has error (not selectable)
      // This prevents showing selected state until backend responds
      if (!data.hasError) {
        const idToStore =
          data.type === BONUS_SLIDER_BONUS_TYPES.DEFAULT
            ? BONUS_SLIDER_BONUS_TYPES.DEFAULT
            : data.bonusId;
        setLocalActiveBonusId(idToStore);
        setIsDropdownOpen(false);
      }

      const { hasError, ...onChangeData } = data;
      onChange?.(onChangeData);
    },
    [onChange]
  );

  return (
    <Box
      className={clsx(styles.bonusWrapper, {
        [styles.dropdownOpenned]: isDropdownOpen && isBonusListAvailable,
        [styles.singleItem]: !isBonusListAvailable,
        [styles.active]:
          !isDropdownOpen &&
          selectedBonus &&
          selectedBonus?.type !== BONUS_SLIDER_BONUS_TYPES.DEFAULT,
        [styles.errorOutline]: !isDropdownOpen && hasErrorOutline
      })}
    >
      <Box
        className={clsx(styles.bonusSelectorItem, {
          [styles.dropdownOpened]: isDropdownOpen,
          [styles.active]:
            !isDropdownOpen &&
            selectedBonus &&
            selectedBonus?.type !== BONUS_SLIDER_BONUS_TYPES.DEFAULT
        })}
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        {selectedBonus ? (
          isAutoSelectable ? (
            <AutoSelectableBonusDropdownItem
              bonus={selectedBonus}
              userCurrency={userCurrency}
              depositAmount={depositAmount}
              isSelected={activeFreeSpinBonusId === selectedBonus.freespinId}
              isInDropdownHeader={true}
            />
          ) : (
            <SelectableBonusDropdownItem
              bonus={selectedBonus}
              userCurrency={userCurrency}
              depositAmount={depositAmount}
              activeBonusId={activeBonusId}
              isInDropdownHeader={true}
            />
          )
        ) : (
          <Box align="center" gap="s">
            <img
              src={
                isAutoSelectable
                  ? defaultAutoSelectableBonusItem.icon
                  : defaultDropdownBonusItem.icon
              }
              alt="bonus-placeholder"
              className={clsx(styles.bonusImage, styles.noBonus)}
            />
            <BonusText
              bonusCardContent={bonusCardContent}
              isDefaultBonus={isSelectedDefaultBonus}
            />
          </Box>
        )}
        {isBonusListAvailable && (
          <Box align="center" justify="center" className={styles.iconWrapper}>
            <Icon
              className={styles.toggleIcon}
              size="m"
              name="icons/general/nav/down"
              color="input_txt"
            />
          </Box>
        )}
      </Box>
      {isBonusListAvailable && (
        <DropdownCollapsibleContainer
          isOpen={isDropdownOpen}
          className={styles.bonusesDropdown}
        >
          <Box direction="column">
            {bonuses.map((bonus) => {
              const bonusId = isAutoSelectable
                ? bonus.freespinId
                : bonus.bonusId;
              // Handle default bonus which doesn't have a bonusId - match by type
              const isDefaultBonus =
                bonus.type === BONUS_SLIDER_BONUS_TYPES.DEFAULT;
              const isActive =
                (isDefaultBonus &&
                  localActiveBonusId === BONUS_SLIDER_BONUS_TYPES.DEFAULT) ||
                (!isDefaultBonus && localActiveBonusId === bonusId) ||
                (!localActiveBonusId && isDefaultBonus);

              return isAutoSelectable ? (
                <AutoSelectableBonusDropdownItem
                  key={bonus.freespinId}
                  bonus={bonus}
                  userCurrency={userCurrency}
                  depositAmount={depositAmount}
                  isSelected={activeFreeSpinBonusId === bonus.freespinId}
                  isActive={isActive}
                />
              ) : (
                <SelectableBonusDropdownItem
                  key={bonus.bonusId || bonus.freespinId || bonus.bonusName}
                  bonus={bonus}
                  userCurrency={userCurrency}
                  depositAmount={depositAmount}
                  activeBonusId={activeBonusId}
                  onClick={handleSelectBonus}
                  isActive={isActive}
                />
              );
            })}
          </Box>
        </DropdownCollapsibleContainer>
      )}
    </Box>
  );
};
