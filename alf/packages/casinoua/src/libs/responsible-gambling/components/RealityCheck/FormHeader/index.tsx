import { FC, MouseEventHandler } from 'react';
import { AText, Box, ToggleCheckbox } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type HeaderProps = {
  checked?: boolean;
  onToggle?: MouseEventHandler;
};

const Header: FC<HeaderProps> = ({ checked, onToggle }) => {
  const { t } = useI18n();

  return (
    <Box className={styles.title}>
      <Box flexGrow="1">
        <AText breed="R" size="m" color="po_txt_color_1">
          {t('responsibleGambling.realityCheck.currentSettings')}
        </AText>
      </Box>

      {onToggle && (
        <Box align="right">
          <ToggleCheckbox checked={checked} onClick={onToggle} />
        </Box>
      )}
    </Box>
  );
};

export default Header;
