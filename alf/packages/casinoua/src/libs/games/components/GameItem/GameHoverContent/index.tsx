import { useMemo } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import {
  CasinoTypeUnion,
  ControlsType,
  INormalizedGame,
  OnGameClick
} from '@namespace/games/src/types';
import { Controls } from '../Controls';
import { FavoriteButton } from '../FavoriteButton';
import { WagerInfo } from '../WagerInfo';
import { GameInfo } from './GameInfo';

import styles from './index.module.css';

type GameHoverContentProps = {
  game: INormalizedGame;
  controls: ControlsType;
  className?: string;
  isDesktop: boolean;
  casinoType?: CasinoTypeUnion;
  onGameClick: OnGameClick;
  gameIndex?: string | number;
  isWideGame?: boolean;
  isLoggedInUser?: boolean;
  excludedBonusGamesList?: number[] | null;
  classNames?: {
    wideGameInfoDesktopWrapper?: string;
    controlsDesktopWrapper?: string;
  };
};

export const GameHoverContent: React.FC<GameHoverContentProps> = ({
  game,
  controls,
  className = '',
  isDesktop,
  casinoType,
  onGameClick,
  gameIndex,
  isWideGame,
  isLoggedInUser,
  excludedBonusGamesList,
  classNames = {}
}) => {
  const {
    serviceName,
    serviceURL,
    hasFavoriteButton,
    backTo,
    isMobileAppRedirect,
    isNativeApp
  } = controls;

  const { wideGameInfoDesktopWrapper, controlsDesktopWrapper } = classNames;
  const { launchGameId } = game;

  const isWagerInfoShow = useMemo(
    () => isLoggedInUser && !!excludedBonusGamesList,
    [isLoggedInUser, excludedBonusGamesList]
  );

  const isGameWagerExcluded = useMemo(
    () => isWagerInfoShow && excludedBonusGamesList?.includes(+launchGameId),
    [isWagerInfoShow, excludedBonusGamesList, launchGameId]
  );

  if (isDesktop) {
    return (
      <Box className={clsx([styles.content, className])}>
        <GameInfo
          className={clsx([styles.gameInfoWrapper, wideGameInfoDesktopWrapper])}
          game={game}
          isWideGame={isWideGame}
        />
        <Box className={styles.infoWrapper}>
          {hasFavoriteButton && (
            <Box
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <FavoriteButton
                casinoType={casinoType}
                game={game}
                serviceURL={serviceURL}
                redirectToPlay={true}
              />
            </Box>
          )}
        </Box>
        <Controls
          casinoType={casinoType}
          serviceName={serviceName}
          serviceURL={serviceURL}
          backTo={backTo}
          isMobileAppRedirect={isMobileAppRedirect}
          isNativeApp={isNativeApp}
          game={game}
          onGameClick={onGameClick}
          gameIndex={gameIndex}
          className={clsx([
            isWideGame && styles.wideGameControls,
            controlsDesktopWrapper
          ])}
        />
        {isWagerInfoShow && (
          <WagerInfo isGameWagerExcluded={isGameWagerExcluded} />
        )}
      </Box>
    );
  }

  return null;
};
