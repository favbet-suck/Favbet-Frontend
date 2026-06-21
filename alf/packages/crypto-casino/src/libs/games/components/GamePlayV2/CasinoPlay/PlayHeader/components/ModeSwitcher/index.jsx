import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { DEMO_MODE, REAL_MODE } from '@namespace/games';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const ModeSwitcher = ({ setPlayMode, playMode }) => {
  const { t } = useI18n();

  const handleRealPlayClick = () => {
    const newValue = playMode === DEMO_MODE ? REAL_MODE : DEMO_MODE;

    setPlayMode(newValue);
  };

  return (
    <Box gap="s" align="center">
      <AText breed="B" size="m" color="txt_color_1">
        {t('games.playForReal.swicher')}
      </AText>
      <Box className={styles.switcherBody} onClick={handleRealPlayClick}>
        <Box
          className={clsx(
            styles.switcher,
            playMode === DEMO_MODE && styles.demo
          )}
        />
      </Box>
      <AText breed="B" size="m" color="txt_color_1">
        {t('games.playForDemo.swicher')}
      </AText>
    </Box>
  );
};

export default ModeSwitcher;
