import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { DEMO_MODE, REAL_MODE } from '@namespace/games';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const ModeSwitcher = ({ setPlayMode, playMode }) => {
  const { t } = useI18n();

  const isDemo = playMode === DEMO_MODE;

  const handleSwitchClick = () => {
    setPlayMode(isDemo ? REAL_MODE : DEMO_MODE);
  };

  return (
    <Box gap="s" align="center">
      <AText breed="B" size="m" color="txt_color_1">
        {t('games.playForReal.swicher')}
      </AText>
      <Box
        className={clsx(
          styles.switcherBody,
          isDemo && styles.activeSwitcherBody
        )}
        onClick={handleSwitchClick}
      >
        <Box
          className={clsx(styles.switcher, isDemo && styles.activeSwitcher)}
        />
      </Box>
      <AText breed="B" size="m" color="txt_color_1">
        {t('games.playForDemo.swicher')}
      </AText>
    </Box>
  );
};

export default ModeSwitcher;
