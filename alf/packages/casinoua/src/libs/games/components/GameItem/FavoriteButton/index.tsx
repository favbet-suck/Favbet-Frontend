import { memo, useCallback, useState } from 'react';
import clsx from 'clsx';
import { Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  gamesStoreActions,
  REAL_MODE,
  useCasinoSettings,
  useGamesStore,
  useGetGameURL,
  useNavigateToGameLaunch
} from '@namespace/games';
import {
  CasinoTypeUnion,
  GameUrlType,
  INormalizedGame
} from '@namespace/games/src/types';
import { Icon, IconSize } from '@namespace/icons2';
import { useNotifications } from '@namespace/notifications';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from './index.module.css';

const { REMOVE_GAME_FAVORITES_LIST, ADD_GAME_FAVORITES_LIST } =
  gamesStoreActions;

type FavoriteButtonProps = {
  redirectToPreview?: boolean;
  className?: string;
  serviceURL?: string;
  casinoType?: CasinoTypeUnion;
  redirectToPlay?: boolean;
  game: INormalizedGame;
  iconSize?: IconSize;
};

export const FavoriteButton = memo(
  ({
    game,
    redirectToPlay = false,
    redirectToPreview = false,
    className = '',
    serviceURL = '',
    casinoType,
    iconSize = 'm'
  }: FavoriteButtonProps) => {
    const { gameCode, provider: gameProvider, gameId } = game || {};
    const [isFetching, setIsFetching] = useState(false);

    const favoritesObj = useGamesStore('favorites');

    const { favoritesRequestEntityName } = useCasinoSettings(casinoType);
    const favorites = favoritesObj[favoritesRequestEntityName]?.ids || [];
    const isFavorite = favorites.includes(gameCode);
    // const isFavorite = true;
    const isLoggedIn = useIsLoggedIn();
    const { errorNotification } = useNotifications();

    const getGameURL = useGetGameURL();
    const navigateToGameLaunch = useNavigateToGameLaunch();

    const redirectGuest = useCallback(() => {
      let type: GameUrlType = redirectToPlay ? 'launch' : 'preview';

      if (redirectToPreview) {
        type = 'previewLogin';
      }

      const gameURL = getGameURL({
        gameCode,
        gameProvider,
        playMode: REAL_MODE,
        serviceURL,
        type
      });

      navigateToGameLaunch(gameURL);
    }, [
      redirectToPlay,
      redirectToPreview,
      gameCode,
      gameProvider,
      serviceURL,
      navigateToGameLaunch
    ]);

    const handleFavorites = useCallback(
      (
        callback: (data: { id: string; entityName: string }) => Promise<void>
      ) => {
        logAction(LOG_ACTIONS.CASINO_FAVORITES, {
          GameProvider: gameProvider,
          IDT: gameProvider
        });
        setIsFetching(true);
        callback({ id: gameId, entityName: favoritesRequestEntityName })
          .catch(({ message }: { message: string }) =>
            errorNotification(message)
          )
          .finally(() => setIsFetching(false));
      },
      [gameProvider, gameId, favoritesRequestEntityName]
    );

    const handleClick = useCallback(() => {
      if (!isLoggedIn) {
        return redirectGuest();
      }

      return isFavorite
        ? handleFavorites(REMOVE_GAME_FAVORITES_LIST)
        : handleFavorites(ADD_GAME_FAVORITES_LIST);
    }, [isLoggedIn, isFavorite, handleFavorites, redirectGuest]);

    return (
      <Button
        intent="quaternary"
        onClick={handleClick}
        actionType="color2"
        size="s"
        className={clsx([
          styles.button,
          className,
          isFavorite && styles.buttonChecked
        ])}
        disabled={isFetching}
      >
        <Icon
          size={iconSize}
          color={isFavorite ? 'state_favorite' : 'accent_color_6'}
          name={`icons/general/state/favorite-${isFavorite ? 'on' : 'off'}`}
        />
      </Button>
    );
  }
);
