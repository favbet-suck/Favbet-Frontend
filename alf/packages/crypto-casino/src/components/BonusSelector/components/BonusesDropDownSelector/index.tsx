import { useCallback, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { BONUS_SLIDER_BONUS_TYPES } from '@namespace/bonuses';
import { Icon } from '@namespace/icons2';
import { DropdownCollapsibleContainer } from '@namespace/navigation-menu/src/common/DropdownCollapsibleContainer';
import { BonusItem } from './components/BonusItem';
import { BonusDetails } from './components/BonusItem/components/BonusDetails';
import { BonusText } from './components/BonusItem/components/BonusText';
import { defaultDropdownBonusItem } from './constants';
import { type BonusDropdownItemType } from './types';
import { isDefaultBonus } from './utils';

import styles from './index.module.css';

type BonusesDropDownSelectorProps = {
  bonuses: BonusDropdownItemType[];
  activeBonusId?: number;
  bonusType?: 'selectable' | 'autoSelectable';
  onChange?: ({ bonusId, type }: { bonusId: number; type?: string }) => void;
};

export const BonusesDropDownSelector = ({
  bonuses,
  activeBonusId,
  bonusType = 'selectable',
  onChange
}: BonusesDropDownSelectorProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [localActiveBonusId, setLocalActiveBonusId] = useState<
    string | number | undefined
  >();

  const isBonusListAvailable = bonuses.length > 1;
  const selectedBonus = useMemo(
    () => bonuses.find(({ id }) => id === localActiveBonusId),
    [localActiveBonusId, bonuses]
  );

  useEffect(() => {
    setLocalActiveBonusId(activeBonusId || BONUS_SLIDER_BONUS_TYPES.DEFAULT);
  }, [activeBonusId]);

  const handleSelectBonus = useCallback(
    (id: string | number, type?: string) => {
      setLocalActiveBonusId(id);
      setIsDropdownOpen(false);

      onChange?.({ bonusId: id as number, type });
    },
    [onChange]
  );

  return (
    <Box
      className={clsx(styles.bonusWrapper, {
        [styles.autoselectedBonus]: bonusType === 'autoSelectable',
        [styles.dropdownOpenned]: isDropdownOpen && isBonusListAvailable,
        [styles.singleItem]: !isBonusListAvailable
      })}
    >
      <Box
        className={styles.bonusSelectorItem}
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <img
          src={selectedBonus?.icon || defaultDropdownBonusItem.icon}
          alt="bonus-placeholder"
          className={clsx(styles.bonusImage, {
            [styles.noBonus]: !selectedBonus || isDefaultBonus(selectedBonus)
          })}
        />
        {selectedBonus ? (
          <BonusText bonus={selectedBonus} isInDropdownHeader={true} />
        ) : (
          <BonusText
            bonus={defaultDropdownBonusItem}
            isInDropdownHeader={true}
          />
        )}
        {isBonusListAvailable && (
          <Box align="center" justify="center" className={styles.iconWrapper}>
            <Icon
              className={styles.toggleIcon}
              size="xs"
              name="icons/general/nav/right"
              color="input_txt"
            />
          </Box>
        )}
        {!isBonusListAvailable &&
          selectedBonus &&
          !isDefaultBonus(selectedBonus) && (
            <BonusDetails bonus={selectedBonus} />
          )}
      </Box>
      {isBonusListAvailable && (
        <DropdownCollapsibleContainer
          isOpen={isDropdownOpen}
          className={styles.bonusesDropdown}
        >
          <Box padding="m 0 0" direction="column">
            {bonuses.map((bonus) => (
              <BonusItem
                key={bonus.id}
                bonus={bonus}
                onClick={handleSelectBonus}
                isActive={
                  localActiveBonusId === bonus.id ||
                  (!localActiveBonusId &&
                    bonus.id === BONUS_SLIDER_BONUS_TYPES.DEFAULT)
                }
              />
            ))}
          </Box>
        </DropdownCollapsibleContainer>
      )}
    </Box>
  );
};
