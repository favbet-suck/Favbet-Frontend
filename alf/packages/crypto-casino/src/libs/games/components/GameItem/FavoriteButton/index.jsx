import { memo, useCallback, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import {
  LOG_ACTIONS,
  logAction,
  OPTIMOVE_EVENTS,
  useLogOptimove
} from '@namespace/analytics';
import {
  gamesStoreActions,
  REAL_MODE,
  useCasinoSettings,
  useGamesStore,
  useGetGameURL
} from '@namespace/games';
import { Icon } from '@namespace/icons2';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from './index.module.css';

const { REMOVE_GAME_FAVORITES_LIST, ADD_GAME_FAVORITES_LIST } =
  gamesStoreActions;

export const FavoriteButton = memo(
  ({
    game = {},
    redirectToPlay = false,
    redirectToPreview = false,
    className = '',
    serviceURL,
    casinoType,
    iconSize = 'm',
    title
  }) => {
    const { gameCode, provider: gameProvider, gameId, gameName } = game;
    const [isFetching, setIsFetching] = useState(false);

    const logOptimove = useLogOptimove();

    const favoritesObj = useGamesStore('favorites');

    const { favoritesRequestEntityName } = useCasinoSettings(casinoType);
    const favorites = favoritesObj[favoritesRequestEntityName]?.ids || [];
    const isFavorite = favorites.includes(gameCode);
    const isLoggedIn = useIsLoggedIn();
    const { errorNotification } = useNotifications();
    const { push } = useHistory();

    const getGameURL = useGetGameURL();

    const redirectGuest = useCallback(() => {
      let type = redirectToPlay ? 'launch' : 'preview';
      if (redirectToPreview) {
        type = 'previewLogin';
      }
      return push(
        getGameURL({
          gameCode,
          gameProvider,
          playMode: REAL_MODE,
          serviceURL,
          type
        })
      );
    }, [
      redirectToPlay,
      redirectToPreview,
      gameCode,
      gameProvider,
      serviceURL,
      push,
      getGameURL
    ]);

    const handleFavorites = useCallback(
      (callback) => {
        logAction(LOG_ACTIONS.CASINO_FAVORITES, {
          GameProvider: gameProvider,
          IDT: gameProvider
        });
        setIsFetching(true);
        callback({ id: gameId, entityName: favoritesRequestEntityName })
          .catch(({ message }) => errorNotification(message))
          .finally(() => setIsFetching(false));
      },
      [gameProvider, gameId, favoritesRequestEntityName]
    );

    const handleClick = useCallback(
      (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!isLoggedIn) {
          return redirectGuest();
        }

        logOptimove(OPTIMOVE_EVENTS.ADDED_TO_FAVORITE, {
          game_id: gameId,
          game_name: gameName,
          value: !isFavorite
        });

        return isFavorite
          ? handleFavorites(REMOVE_GAME_FAVORITES_LIST)
          : handleFavorites(ADD_GAME_FAVORITES_LIST);
      },
      [isLoggedIn, isFavorite, handleFavorites, redirectGuest]
    );

    const button = (
      <Button
        onClick={title ? () => {} : handleClick} // fixed double favourites set
        intent="quaternary"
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

    if (title) {
      return (
        <Box
          align="center"
          left="m"
          right="m"
          gap="s"
          onClick={handleClick}
          className={styles.wrapper}
        >
          {button}
          <AText
            size="m"
            breed="B"
            color="accent_color_6"
            className={styles.title}
          >
            {title}
          </AText>
        </Box>
      );
    }

    return button;
  }
);
