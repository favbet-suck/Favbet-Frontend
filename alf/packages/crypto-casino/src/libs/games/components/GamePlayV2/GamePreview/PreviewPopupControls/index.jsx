import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { CONTROL_MODE_TYPES } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useGameControls } from '../../../../hooks';

import styles from './index.module.css';

export const PreviewPopupControls = ({
  game,
  casinoType,
  buttonSize = 'l',
  className = ''
}) => {
  const { hasDemoSupport } = game;
  const { t } = useI18n();

  const { onRealPlayClick, onDemoPlayClick } = useGameControls({
    game,
    casinoType,
    controlsMode: CONTROL_MODE_TYPES.LAUNCH,
    backTo: window.location.pathname
  });

  return (
    <Box className={clsx([styles.wrapper, className])} justify="center" gap="s">
      <Button
        className={clsx([styles.control])}
        onClick={onRealPlayClick}
        actionType="color1"
        intent="primary"
        size={buttonSize}
      >
        <Icon
          color="btn_primary_txt_color_1"
          size="s"
          name="icons/general/action/play"
          className={styles.icon}
        />

        {t('web.games.play')}
      </Button>
      {hasDemoSupport && (
        <Button
          className={clsx([styles.control])}
          onClick={onDemoPlayClick}
          actionType="color2"
          size={buttonSize}
        >
          <Icon
            color="btn_primary_txt_color_2"
            size="s"
            name="icons/general/action/play"
            className={styles.icon}
          />
          {t('web.games.demo')}
        </Button>
      )}
    </Box>
  );
};
