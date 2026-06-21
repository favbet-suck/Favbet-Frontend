import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { CONTROL_MODE_TYPES } from '@namespace/games';
import {
  CasinoTypeUnion,
  INormalizedGame,
  OnGameClick
} from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { useGameControls } from '../../../hooks';

import styles from './index.module.css';

type PreviewPopupControlsProps = {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
  onGameLaunch?: OnGameClick;
};

export const PreviewPopupControls = ({
  game,
  casinoType,
  onGameLaunch
}: PreviewPopupControlsProps) => {
  const { hasDemoSupport } = game;
  const { t } = useI18n();

  const { onRealPlayClick, onDemoPlayClick } = useGameControls({
    game,
    casinoType,
    controlsMode: CONTROL_MODE_TYPES.LAUNCH,
    onGameClick: onGameLaunch
  });

  return (
    <Box className={styles.wrapper} align="center" justify="center">
      <Button
        className={clsx([styles.control])}
        onClick={onRealPlayClick}
        size="xl"
      >
        <AText breed="B" size="m">
          {t('web.games.playNow')}
        </AText>
      </Button>
      {hasDemoSupport && (
        <Button
          className={clsx([styles.control, styles.controlDemo])}
          onClick={onDemoPlayClick}
          intent="quaternary"
          actionType="color4"
          size="xl"
        >
          <AText breed="B" size="m">
            {t('web.games.demoPlay')}
          </AText>
        </Button>
      )}
    </Box>
  );
};
