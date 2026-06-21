import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { CONTROL_MODE_TYPES } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useLiteMode } from '@namespace/lite-mode';
import { useGameControls } from '../../../hooks';

import styles from './index.module.css';

export const PreviewPopupControls = ({ game, casinoType }) => {
  const { hasDemoSupport } = game;
  const { t } = useI18n();
  const liteMode = useLiteMode();
  const { onRealPlayClick, onDemoPlayClick } = useGameControls({
    game,
    casinoType,
    controlsMode: CONTROL_MODE_TYPES.LAUNCH
  });

  return (
    <Box className={styles.wrapper} justify="center" align="center" gap="s">
      <Button
        className={clsx([styles.control])}
        onClick={() => onRealPlayClick(true)}
        actionType="color1"
        intent="primary"
        size="l"
      >
        <Box align="center" justify="center">
          <Icon
            color="btn_primary_txt_color_1"
            size="s"
            name="icons/general/action/play"
            className={styles.icon}
          />

          {t('web.games.play')}
        </Box>
      </Button>
      {hasDemoSupport && !liteMode && (
        <Button
          className={clsx([styles.control])}
          onClick={() => onDemoPlayClick(true)}
          actionType="color2"
          size="l"
        >
          <Box align="center" justify="center">
            <Icon
              color="btn_primary_txt_color_2"
              size="s"
              name="icons/general/action/play"
              className={styles.icon}
            />
            {t('web.games.demo')}
          </Box>
        </Button>
      )}
    </Box>
  );
};
