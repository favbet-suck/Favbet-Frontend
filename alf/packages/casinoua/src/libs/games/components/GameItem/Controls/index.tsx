import { useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import {
  CONTROL_MODE_TYPES,
  DEMO_MODE,
  REAL_MODE,
  useGetLobbyPageUrl
} from '@namespace/games';
import {
  CasinoTypeUnion,
  INormalizedGame,
  OnGameClick
} from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useGameControls } from '../../../hooks';

import styles from './index.module.css';

type ControlsProps = {
  serviceName?: string;
  serviceURL?: string;
  game: INormalizedGame;
  className?: string;
  classNames?: {
    wrapper?: string;
    control?: string;
    active?: string;
  };
  isDemoActive?: boolean;
  isRealActive?: boolean;
  onUnAuthorizedPlay?: () => void;
  onCancelUnAuthorizedPlay?: () => void;
  setIsDisplayUnavailableScreen?: (value: boolean) => void;
  controlsMode?: (typeof CONTROL_MODE_TYPES)[keyof typeof CONTROL_MODE_TYPES];
  onGameClick?: OnGameClick;
  gameIndex?: string | number;
  casinoType?: CasinoTypeUnion;
  backTo?: string;
  isMobileAppRedirect?: boolean;
  isNativeApp?: boolean;
  sectionName?: string;
  categoryName?: string;
  isGamesInfoPage?: boolean;
};

export const Controls: React.FC<ControlsProps> = ({
  serviceName = '',
  serviceURL,
  game,
  className = '',
  classNames: { wrapper = '', control = '', active = '' } = {},
  isDemoActive = false,
  isRealActive = false,
  onUnAuthorizedPlay,
  onCancelUnAuthorizedPlay,
  setIsDisplayUnavailableScreen,
  controlsMode = CONTROL_MODE_TYPES.REDIRECT,
  onGameClick = () => {},
  gameIndex = 0,
  casinoType,
  backTo,
  isMobileAppRedirect = false,
  isNativeApp = false
}) => {
  const { gameCode, hasDemoSupport, labels = [] } = game;
  const { t } = useI18n();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const actualServiceURL = serviceURL || lobbyPageUrl; // TODO: take only from serviceURL ?
  const { push } = useHistory();

  const { onRealPlayClick, onDemoPlayClick } = useGameControls({
    serviceURL,
    game,
    onUnAuthorizedPlay,
    onCancelUnAuthorizedPlay,
    setIsDisplayUnavailableScreen,
    controlsMode,
    onGameClick,
    gameIndex,
    casinoType,
    backTo
  });

  // TODO: won't need isMobileAppRedirect logic after release of new app redirects logic
  // for now need this so native app could track redirect and apply its own game launch logic
  // used only in promo games list for now

  const onHandleRealPlayClick = useCallback(
    () =>
      isNativeApp
        ? push(`${actualServiceURL}/open/game?gameId=${gameCode}`)
        : onRealPlayClick(),
    [onRealPlayClick, isNativeApp, push, actualServiceURL, gameCode]
  );

  return (
    <Box
      align="center"
      direction="column"
      className={clsx([styles.controls, wrapper, className])}
    >
      {/* TODO: rewrite this using some new button from uikit ? */}
      <Box
        align="center"
        justify="center"
        className={clsx([
          styles.control,
          styles.controlReal,
          control,
          isRealActive && active
        ])}
        data-gtm={`Game-launch ${serviceName.toLowerCase()} ${REAL_MODE} ${gameCode} ${labels.join(
          ' '
        )}`}
        {...(isMobileAppRedirect
          ? {
              component: 'a',
              href: `${actualServiceURL}/open/game?gameId=${gameCode}`
            }
          : { onClick: onHandleRealPlayClick })}
      >
        <Icon
          size="2xl"
          color="accent_color_6"
          name="icons/general/state/start-off"
          className={styles.startOff}
        />
        <Icon
          size="2xl"
          color="accent_color_6"
          name="icons/general/state/start-on"
          className={styles.startOn}
        />
      </Box>
      {!isNativeApp && (
        <Button
          intent="quaternary"
          actionType="color3"
          size="s"
          className={clsx([
            styles.control,
            styles.controlDemo,
            control,
            isDemoActive && active,
            !hasDemoSupport && styles.controlHidden
          ])}
          onClick={onDemoPlayClick}
          data-gtm={`Game-launch ${serviceName.toLowerCase()} ${DEMO_MODE} ${gameCode} ${labels.join(
            ' '
          )}`}
        >
          <AText breed="BU" size="m">
            {t('web.games.demo')}
          </AText>
        </Button>
      )}
    </Box>
  );
};

export default Controls;
