import { head, isEmpty } from 'ramda';
import { jackpotWinsStates } from '@namespace/bonuses/src/constants';
import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { IS_USE_PLEX_API } from '../constants';
import {
  getFeedGames,
  getGamesByLaunchIds,
  getJackpotWins
} from '../hooks/api';
import {
  JackpotNormalizedGamesType,
  JackpotsType,
  JackpotWin,
  PlatformType
} from '../types';
import { getInHouseJackpotsOrder } from '../utils';
import {
  calcTotalInHouseJackpot,
  formatInHouseJackpotWinnersGames,
  formatInHouseJackpotWinnersGamesPlex,
  formatJackpots
} from './normalize';
import { IInHouseJackpotsState, useInHouseJackpotsStore } from './store';

export const actionsCreator = ({
  setState
}: BaseStore<IInHouseJackpotsState>) => ({
  FETCH_IN_HOUSE_JACKPOT_WINNERS_GAMES: async (
    launchIds: string[],
    opts: { lang: string; platform: PlatformType; feedName?: string }
  ) => {
    try {
      const { lang, platform, feedName } = opts ?? {};

      let formattedGames: JackpotNormalizedGamesType = {};

      if (IS_USE_PLEX_API) {
        const data = await getFeedGames({
          lang,
          platform,
          feedName,
          filter: { limit: 24, launchId: launchIds }
        });
        formattedGames = formatInHouseJackpotWinnersGamesPlex({
          games: data.games
        });
      } else {
        const data = await getGamesByLaunchIds(launchIds);
        formattedGames = formatInHouseJackpotWinnersGames(data);
      }

      setState((state) => ({
        games: {
          ...state.games,
          ...formattedGames
        }
      }));
    } catch (e) {
      if (e instanceof Error) {
        throw new Error(e.message);
      }
    }
  },

  SET_IN_HOUSE_JACKPOT_WIN: (jackpotWin: JackpotWin | null) => {
    setState({ jackpotWin });
  },

  FETCH_IN_HOUSE_JACKPOT_WINS: async () => {
    try {
      const { status, data } = await getJackpotWins({
        statuses: [jackpotWinsStates.AVAILABLE]
      });

      if (status === 'success' && data.items.length > 0) {
        const [lastWonJackpot] = data.items;

        setState({
          jackpotWin: { ...lastWonJackpot, jackpotId: lastWonJackpot.id }
        });
      }
    } catch (e) {
      if (e instanceof Error) {
        throw new Error(e.message);
      }
    }
  },

  SET_IN_HOUSE_JACKPOTS: (jackpots: JackpotsType, userCurrency: string) => {
    if (!isEmpty(jackpots)) {
      const formattedJackpots = formatJackpots(jackpots, userCurrency);

      setState({
        jackpots: formattedJackpots,
        ids: getInHouseJackpotsOrder(jackpots),
        totalJackpot: calcTotalInHouseJackpot(formattedJackpots),
        currency: head(Object.values(formattedJackpots))?.convertedCurrency
      });
    }
  }
});

export const inHouseJackpotsActions = makeActions(
  actionsCreator,
  useInHouseJackpotsStore
);
