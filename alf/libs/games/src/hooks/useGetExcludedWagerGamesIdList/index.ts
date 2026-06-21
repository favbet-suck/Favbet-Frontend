import { useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useIsLoggedIn } from '@namespace/user/src/store';
import {
  gamesStoreActions,
  useExcludedActiveBonusGamesList
} from '../../store';

const { FETCH_WAGER_EXCLUDED_GAME_LIST } = gamesStoreActions;

export const useGetExcludedWagerGamesIdList = () => {
  const isLoggedIn = useIsLoggedIn();
  const { isAlreadyBeenRequested } = useExcludedActiveBonusGamesList();

  const { isGamesWagerInfoEnabled } = useOtherSettings();

  useEffect(() => {
    if (isLoggedIn && !isAlreadyBeenRequested && isGamesWagerInfoEnabled) {
      FETCH_WAGER_EXCLUDED_GAME_LIST();
    }
  }, [isLoggedIn, isGamesWagerInfoEnabled]);
};
