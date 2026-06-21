import { AText, Box, ToggleCheckbox } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const Header = ({ checked, onToggle }) => {
  const { t } = useI18n();

  if (!onToggle) {
    return (
      <Box bottom="m">
        <AText breed="B">
          {t('responsibleGambling.realityCheck.currentSettings')}
        </AText>
      </Box>
    );
  }

  return (
    <Box align="center" justify="between" bottom="m" className={styles.wrapper}>
      <AText breed="B">
        {t('responsibleGambling.realityCheck.currentSettings')}
      </AText>
      <ToggleCheckbox checked={checked} onClick={onToggle} />
    </Box>
  );
};
