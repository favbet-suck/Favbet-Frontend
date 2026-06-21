import clsx from 'clsx';
import { Box, Radio } from '@alf/uikit';
import {
  BONUS_SLIDER_BONUS_TYPES,
  useDepositBonusCardContent
} from '@namespace/bonuses';
import { BonusDetails } from './BonusItem/BonusDetails';
import { BonusText } from './BonusItem/BonusText';

import styles from './index.module.css';

export const AutoSelectableBonusDropdownItem = ({
  bonus,
  userCurrency,
  isActive,
  isInDropdownHeader = false
}) => {
  const { type } = bonus;
  const isDefaultBonus = type === BONUS_SLIDER_BONUS_TYPES.DEFAULT;

  const bonusImageName = isDefaultBonus ? 'default' : 'freespin';

  const oldImageUrl = `/images/bonuses/depositBonuses/autoselectable/${bonusImageName}.png`;
  const icon = oldImageUrl;
  const bonusCardContent = useDepositBonusCardContent({
    bonus,
    userCurrency,
    isShowCurrency: true
  });

  if (isInDropdownHeader) {
    return (
      <Box align="center" gap="s">
        <img src={icon} alt="bonus" className={styles.bonusImage} />
        <BonusText
          bonusCardContent={bonusCardContent}
          isDefaultBonus={isDefaultBonus}
        />
      </Box>
    );
  }

  return (
    <Box className={clsx([styles.itemContent, isActive && styles.active])}>
      <Radio
        size="m"
        classNames={{
          radioClassName: clsx(styles.radio, styles.invisibleRadio),
          wrapperClassName: styles.radioWrapper
        }}
        checked={isActive}
      />
      <BonusText
        bonusCardContent={bonusCardContent}
        isDefaultBonus={isDefaultBonus}
      />
      <BonusDetails bonus={bonus} />
    </Box>
  );
};
