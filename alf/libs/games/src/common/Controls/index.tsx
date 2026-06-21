import React from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { DEMO_MODE, REAL_MODE } from '../../constants';
import { useGameControls } from '../../hooks';
import { IControlsProps } from './types';

import styles from './index.module.css';

const Controls: React.FC<IControlsProps> = ({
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
  controlsMode = 'redirect',
  onGameClick = () => {},
  gameIndex = 0,
  casinoType,
  backTo,
  isMobileAppRedirect = false,
  isNativeApp = false,
  sectionName,
  categoryName,
  isGamesInfoPage,
  additionalLogActionAttributes,
  isRealDisabled = false,
  isDemoDisabled = false
}) => {
  const { t } = useI18n();

  const { gameCode, hasDemoSupport, labels = [], tags = [] } = game;
  const isRecommendedGame = tags.some((tag) => tag.includes('rec_'));

  const { handleDemoPlayClick, handleRealPlayClick, actualServiceURL } =
    useGameControls({
      serviceURL,
      game,
      controlsMode,
      onUnAuthorizedPlay,
      onCancelUnAuthorizedPlay,
      setIsDisplayUnavailableScreen,
      onGameClick,
      gameIndex,
      casinoType,
      isGamesInfoPage,
      sectionName,
      categoryName,
      additionalLogActionAttributes,
      isNativeApp,
      backTo
    });

  // TODO: won't need isMobileAppRedirect logic after release of new app redirects logic
  // for now need this so native app could track redirect and apply its own game launch logic
  // used only in promo games list for now

  return (
    <Box
      align="center"
      className={clsx([styles.controls, wrapper, className])}
      data-role="game-controls-wrapper"
    >
      <Button
        actionType="color2"
        size="l"
        className={`
          ${styles.control}
          ${control}
          ${isRealActive ? active : ''}
          ${isRecommendedGame ? 'recommendedGame' : ''}`}
        data-gtm={`Game-launch ${serviceName.toLowerCase()} ${REAL_MODE} ${gameCode} ${labels.join(
          ' '
        )}`}
        {...(isMobileAppRedirect
          ? {
              component: 'a',
              href: `${actualServiceURL}/open/game?gameId=${gameCode}`
            }
          : { onClick: handleRealPlayClick })}
        data-role="game-controls-play-real-button"
        disabled={isRealDisabled}
      >
        <AText breed="BU" size="m">
          {t('games.playForReal')}
        </AText>
      </Button>
      {hasDemoSupport && !isNativeApp && (
        <Button
          intent="secondary"
          actionType="color4"
          size="l"
          className={clsx([
            styles.control,
            control,
            isDemoActive && active,
            isRecommendedGame && 'recommendedGame'
          ])}
          onClick={handleDemoPlayClick}
          data-gtm={`Game-launch ${serviceName.toLowerCase()} ${DEMO_MODE} ${gameCode} ${labels.join(
            ' '
          )}`}
          data-role="game-controls-play-demo-button"
          disabled={isDemoDisabled}
        >
          <AText breed="BU" size="m">
            {t('games.demo')}
          </AText>
        </Button>
      )}
    </Box>
  );
};

export default Controls;
