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
  isLoggedInUser,
  excludedBonusGamesList,
  link
}) => {
  const { serviceName, serviceURL, hasFavoriteButton } = controls;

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
        <Box justify="between" align="flex-start" gap="xs">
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
          serviceName={serviceName}
          game={game}
          casinoType={casinoType}
          link={link}
        />
        {isWagerInfoShow && (
          <WagerInfo isGameWagerExcluded={isGameWagerExcluded} />
        )}
      </Box>
    );
  }

  return null;
};
