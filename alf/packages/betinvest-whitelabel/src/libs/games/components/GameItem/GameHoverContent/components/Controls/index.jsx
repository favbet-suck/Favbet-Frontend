import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { CONTROL_MODE_TYPES, DEMO_MODE, REAL_MODE } from '@namespace/games';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useGameControls } from '../../../../../hooks';

import styles from './index.module.css';

export const Controls = ({ serviceName = '', game, casinoType, link }) => {
  const { gameCode, hasDemoSupport, labels = [] } = game;
  const { t } = useI18n();

  const { onRealPlayClick, onDemoPlayClick } = useGameControls({
    game,
    casinoType,
    controlsMode: CONTROL_MODE_TYPES.LAUNCH
  });

  return (
    <>
      <Box
        align="center"
        justify="center"
        className={clsx(styles.controlReal)}
        data-gtm={`Game-launch ${serviceName.toLowerCase()} ${REAL_MODE} ${gameCode} ${labels.join(
          ' '
        )}`}
        onClick={() => onRealPlayClick(true)}
      >
        <Icon
          size="2xl"
          color="accent_color_6"
          name="icons/general/action/play_fill"
          className={styles.actionIcon}
        />
      </Box>
      <Box align="between" direction="column" justify="center">
        <Button
          intent="quaternary"
          actionType="color3"
          size="s"
          className={clsx([
            !hasDemoSupport && styles.controlHidden,
            styles.hiddenButton
          ])}
          data-gtm={`Game-launch ${serviceName.toLowerCase()} ${DEMO_MODE} ${gameCode} ${labels.join(
            ' '
          )}`}
          {...(link
            ? { component: LocalizedLink, to: link }
            : { onClick: () => onDemoPlayClick(true) })}
        >
          <AText breed="BU" size="m">
            {t('web.games.demo')}
          </AText>
        </Button>
      </Box>
    </>
  );
};
