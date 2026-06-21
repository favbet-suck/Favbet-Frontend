import { AText, Box, ToggleCheckbox } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const ToggleHeader = ({ type, checked, onToggle }) => {
  const { t } = useI18n();

  return (
    <Box align="center" justify="between" bottom="m" className={styles.wrapper}>
      <AText breed="B" size="m" color="po_txt_color_1">
        {t(`responsibleGambling.limits.${type}.currentSettings`)}
      </AText>
      {onToggle && <ToggleCheckbox checked={checked} onClick={onToggle} />}
    </Box>
  );
};
