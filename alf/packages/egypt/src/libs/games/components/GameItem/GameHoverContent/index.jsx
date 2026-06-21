import { useMemo } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { FavoriteButton } from '../FavoriteButton';
import { WagerInfo } from '../WagerInfo';
import { Controls } from './components/Controls';
import { GameInfo } from './components/GameInfo';

import styles from './index.module.css';

export const GameHoverContent = ({
  game,
  controls,
  className = '',
  isDesktop,
  casinoType,
  onGameClick,
  gameIndex,
  isLoggedInUser,
  excludedBonusGamesList
}) => {
  const { serviceName, serviceURL, hasFavoriteButton, backTo } = controls;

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
        <Box
          justify="between"
          align="flex-start"
          gap="xs"
          className={styles.gameHoverTitle}
        >
          <GameInfo className={styles.gameInfoWrapper} game={game} />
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
                className={styles.favoriteButton}
              />
            </Box>
          )}
        </Box>
        <Controls
          casinoType={casinoType}
          serviceName={serviceName}
          serviceURL={serviceURL}
          backTo={backTo}
          game={game}
          onGameClick={onGameClick}
          gameIndex={gameIndex}
        />
        {isWagerInfoShow && (
          <WagerInfo isGameWagerExcluded={isGameWagerExcluded} />
        )}
      </Box>
    );
  }

  return null;
};
