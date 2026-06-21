import { useEffect } from 'react';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { gamesStoreActions, useGamesStore } from '../../store';
import { CasinoTypeUnion } from '../../types';
import { useCasinoSettings } from '../useCasinoSettings';

const { GET_FAVORITES_LIST } = gamesStoreActions;

export const useLoadFavoritesList = (casinoType: CasinoTypeUnion) => {
  const isLoggedIn = useIsLoggedIn();
  const favorites = useGamesStore('favorites');
  const { favoritesRequestEntityName } = useCasinoSettings(casinoType);
  const favoritesIsLoaded = favorites[favoritesRequestEntityName]?.isLoaded;

  useEffect(() => {
    if (isLoggedIn && !favoritesIsLoaded) {
      GET_FAVORITES_LIST(favoritesRequestEntityName);
    }
  }, [isLoggedIn, favoritesIsLoaded, favoritesRequestEntityName]);
};
