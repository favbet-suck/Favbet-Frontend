import React, { memo, useCallback, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';
import {
  useCasinoSettings,
  useGetGameURL,
  useNavigateToGameLaunch
} from '../../hooks';
import {
  gamesStoreActions,
  useGetFavoritesDataByEntityName
} from '../../store';
import { GameModeUnion, GameUrlType } from '../../types';
import { AnalyticFavoriteGameAttributes, FavoriteButtonProps } from './types';

import styles from './index.module.css';

const {
  REMOVE_GAME_FAVORITES_LIST: REMOVE_GAME_FAVORITES_LIST_ZUSTAND,
  ADD_GAME_FAVORITES_LIST: ADD_GAME_FAVORITES_LIST_ZUSTAND
} = gamesStoreActions;

const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  game,
  label,
  redirectToPlay = false,
  redirectToPreview = false,
  className = '',
  labelClassName = '',
  serviceURL,
  casinoType,
  iconSize = 'm',
  colorInactive = 'line_color_6',
  colorActive = 'state_favorite',
  sectionName,
  categoryName,
  buttonIntent = 'quaternary',
  buttonSize = 's',
  labelColor = 'state_info',
  buttonActionType = 'color2',
  labelSize = 'm',
  onClick,
  favoriteIconName
}) => {
  const { gameCode, provider: gameProvider, gameId, providerId } = game ?? {};
  const [isFetching, setIsFetching] = useState(false);

  const { favoritesRequestEntityName } = useCasinoSettings(casinoType);
  const favoritesData = useGetFavoritesDataByEntityName(
    favoritesRequestEntityName
  );
  const favorites = favoritesData?.ids || [];
  const isFavorite = !!gameCode && favorites.includes(gameCode);
  const isLoggedIn = useIsLoggedIn();
  const { errorNotification } = useNotifications();
  const { push } = useHistory();
  const { pathname } = useLocation();
  const { games: casinoPage, gamePreview } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();
  const getGameURL = useGetGameURL();
  const navigateToGameLaunch = useNavigateToGameLaunch();

  const redirectGuest = useCallback(() => {
    let type: GameUrlType = redirectToPlay ? 'launch' : 'preview';
    if (redirectToPreview) {
      type = 'previewLogin';
    }
    const playMode: GameModeUnion = 'real';

    navigateToGameLaunch(
      getGameURL({
        gameCode,
        gameProvider,
        playMode,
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
    navigateToGameLaunch
  ]);

  const handleFavorites = useCallback(
    (callback: (data: { id: string; entityName: string }) => Promise<void>) => {
      logAction(LOG_ACTIONS.CASINO_FAVORITES, {
        GameProvider: gameProvider,
        IDT: gameProvider
      });
      setIsFetching(true);
      callback({ id: gameId, entityName: favoritesRequestEntityName })
        .catch(({ message }: { message: string }) => errorNotification(message))
        .finally(() => setIsFetching(false));
    },
    [gameProvider, gameId, favoritesRequestEntityName]
  );

  const handleClick = useCallback(() => {
    if (!isFavorite) {
      const isGameDetailsPage = pathname.startsWith(
        `${casinoPage}${gamePreview}`
      );

      const attributes: AnalyticFavoriteGameAttributes = {
        game_name: gameId,
        provider_name: providerId
      };

      if (!isGameDetailsPage) {
        attributes.category_name = categoryName || sectionName;
      }

      logAmplitude({
        actionName: LOG_ACTIONS.CASINO_FAVORITE_ADD,
        attributes
      });
    }

    onClick?.(isFavorite);

    if (!isLoggedIn) {
      return redirectGuest();
    }

    return isFavorite
      ? handleFavorites(REMOVE_GAME_FAVORITES_LIST_ZUSTAND)
      : handleFavorites(ADD_GAME_FAVORITES_LIST_ZUSTAND);
  }, [
    isFavorite,
    isLoggedIn,
    pathname,
    gameId,
    providerId,
    logAmplitude,
    sectionName,
    categoryName,
    redirectGuest
  ]);

  const iconName =
    favoriteIconName ||
    `icons/general/state/favorite-${isFavorite ? 'on' : 'off'}`;

  return (
    <Button
      intent={buttonIntent}
      onClick={handleClick}
      actionType={buttonActionType}
      size={buttonSize}
      className={clsx([styles.button, className])}
      disabled={isFetching}
      data-role="favorite-button"
    >
      <Box align="center" data-role="favorite-button-content">
        <Icon
          size={iconSize}
          color={isFavorite ? colorActive : colorInactive}
          name={iconName}
          data-role="favorite-button-icon"
        />
        {label && (
          <AText
            breed="BU"
            size={labelSize}
            className={clsx([styles.label, labelClassName])}
            color={labelColor}
            data-role="favorite-button-label"
          >
            {label}
          </AText>
        )}
      </Box>
    </Button>
  );
};

export default memo(FavoriteButton);
