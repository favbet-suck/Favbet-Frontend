import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { CONTROL_MODE_TYPES } from '@namespace/games';
import { CasinoTypeUnion, INormalizedGame } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { useGameControls } from '../../../hooks';

import styles from './index.module.css';

type PreviewPopupControlsProps = {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
};

export const PreviewPopupControls = ({
  game,
  casinoType
}: PreviewPopupControlsProps) => {
  const { hasDemoSupport } = game;
  const { t } = useI18n();

  const { onRealPlayClick, onDemoPlayClick } = useGameControls({
    game,
    casinoType,
    controlsMode: CONTROL_MODE_TYPES.LAUNCH
  });

  return (
    <Box className={styles.wrapper} align="center" justify="center">
      <Button
        className={clsx([styles.control])}
        onClick={onRealPlayClick}
        actionType="color4"
        intent="primary"
      >
        <AText breed="B" size="m">
          {t('web.games.play')}
        </AText>
      </Button>
      {hasDemoSupport && (
        <Button
          className={clsx([styles.control, styles.controlDemo])}
          onClick={onDemoPlayClick}
        >
          <AText breed="B" size="m">
            {t('web.games.demo')}
          </AText>
        </Button>
      )}
    </Box>
  );
};
