import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const BonusText = ({ bonusCardContent, isDefaultBonus = false }) => {
  const { t } = useI18n();
  const { bonusTitle, bonusDescriptionTitle1, bonusDescriptionValue1 } =
    bonusCardContent || {};

  return (
    <Box className={styles.itemText}>
      <AText
        className={styles.title}
        breed={isDefaultBonus ? 'R' : 'B'}
        size="l"
        color="input_txt"
      >
        {bonusTitle}
      </AText>
      {bonusDescriptionTitle1 && (
        <Box className={styles.text} padding="xs 0 0 0" gap="xs">
          <AText size="s" color="input_help_txt" className={styles.textTitle}>
            {t(bonusDescriptionTitle1)}
          </AText>
          <Box className={styles.textValue}>
            <AText size="s" color="input_help_txt">
              {bonusDescriptionValue1}
            </AText>
          </Box>
        </Box>
      )}
    </Box>
  );
};
