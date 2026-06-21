import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const BonusSliderItemDescriptionWrapper = ({
  isAutoSelectableBonus,
  sliderIndex,
  isActive,
  children,
  bonusTitle,
  currency = ''
}) => {
  const { t } = useI18n();

  const IS_NO_BONUS = !isAutoSelectableBonus && sliderIndex === 0;

  return (
    <Box
      className={clsx([
        styles.textWrapper,
        IS_NO_BONUS && styles.noBonus,
        isActive && styles.active
      ])}
      padding="s"
      direction="column"
    >
      <Box
        className={clsx([styles.labelWrapper, styles[currency.toLowerCase()]])}
        justify="center"
        align="center"
      >
        <AText size="2xs" breed="BU" style={{ opacity: '.55' }}>
          {IS_NO_BONUS ? t('no.thanks.bonus', 'thanks') : currency}
        </AText>
      </Box>
      <AText
        className={styles.title}
        transform="uppercase"
        size={IS_NO_BONUS ? 'm' : 's'}
      >
        {bonusTitle}
      </AText>
      {children}
    </Box>
  );
};
