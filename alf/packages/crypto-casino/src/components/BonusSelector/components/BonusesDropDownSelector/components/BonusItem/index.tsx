import clsx from 'clsx';
import { Box, Radio } from '@alf/uikit';
import { type BonusTypesKeys } from '@namespace/bonuses';
import { type BonusDropdownItemType } from '../../types';
import { isDefaultBonus } from '../../utils';
import { BonusDetails } from './components/BonusDetails';
import { BonusText } from './components/BonusText';

import styles from './index.module.css';

type BonusItemProps = {
  bonus: BonusDropdownItemType;
  onClick: (itemId: string | number, type?: BonusTypesKeys) => void;
  isActive?: boolean;
};

export const BonusItem = ({ bonus, onClick, isActive }: BonusItemProps) => {
  const handleClick = () => {
    if (isActive) {
      return;
    }

    onClick(bonus.id, isDefaultBonus(bonus) ? undefined : bonus.type);
  };

  return (
    <Box
      className={clsx(styles.itemContent, {
        [styles.active]: isActive
      })}
      onClick={handleClick}
    >
      <Radio
        size="m"
        classNames={{
          radioClassName: styles.radio,
          wrapperClassName: styles.radioWrapper
        }}
        checked={isActive}
      />
      <BonusText bonus={bonus} />
      {!isDefaultBonus(bonus) ? <BonusDetails bonus={bonus} /> : null}
    </Box>
  );
};
