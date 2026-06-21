import { ComponentType } from 'react';
import { ProfileDataLoadWrapper } from '@namespace/account';
import { BetSlipLoadWrapper } from '@namespace/betslip';
import { BonusesConvertationWrapper } from '@namespace/bonuses';
import { WRAPPER_TYPES } from '@namespace/cms';
import { VirtualSportsWrapper } from '@namespace/virtual-sports';
import { getAsyncImportWithFlag } from '../../utils/getAsyncImportWithFlag';

type PageWrappersMap = {
  [key: string]:
    | ComponentType<unknown>
    | {
        async: boolean;
        request: () => Promise<unknown>;
      }
    | (() => null);
};

export const pageWrappersMap: PageWrappersMap = {
  [WRAPPER_TYPES.PRE_MATCH_ROUTES_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/wrappers/PreMatchRoutes')
  ),
  [WRAPPER_TYPES.PRE_MATCH_SPORTS_BOOK_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/wrappers/PreMatchSportsBook')
  ),
  [WRAPPER_TYPES.LIVE_ROUTES_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/wrappers/LiveRoutes')
  ),
  [WRAPPER_TYPES.LIVE_SPORTS_BOOK_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/wrappers/LiveSportsBook')
  ),
  [WRAPPER_TYPES.TOP_EVENTS_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/wrappers/TopEvents')
  ),
  [WRAPPER_TYPES.TOP_EVENTS_WRAPPER_2]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/wrappers/TopEvents2')
  ),
  [WRAPPER_TYPES.CYBER_SPORTS_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/wrappers/CyberSports')
  ),

  [WRAPPER_TYPES.VIRTUAL_SPORTS_WRAPPER]: VirtualSportsWrapper,

  [WRAPPER_TYPES.BETSLIP_LOAD]: BetSlipLoadWrapper,

  [WRAPPER_TYPES.SPORTS_BOOK_COMMON_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/wrappers/SportsBookCommon')
  ),

  [WRAPPER_TYPES.PROMOTIONS_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/promotions/src/wrappers/Promotions')
  ),

  [WRAPPER_TYPES.ARTICLES_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/articles/src/wrappers/Articles'),
    'ArticlesWrapper'
  ),

  [WRAPPER_TYPES.PROFILE_DATA_LOAD_WRAPPER]: ProfileDataLoadWrapper,

  [WRAPPER_TYPES.BONUSES_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/wrappers/BonusesWrapper'),
    'BonusesWrapper'
  ),

  [WRAPPER_TYPES.BONUSES_LIST_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/wrappers/BonusesListWrapper'),
    'BonusesListWrapper'
  ),

  [WRAPPER_TYPES.PRE_WAGER_BONUSES_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/bonuses/src/wrappers/PreWagerBonusesWrapper'),
    'PreWagerBonusesWrapper'
  ),

  [WRAPPER_TYPES.BONUSES_CONVERTATION_WRAPPER]: BonusesConvertationWrapper,

  [WRAPPER_TYPES.POPULAR_SPORT_EVENTS_WRAPPER]: getAsyncImportWithFlag(
    () => import('@namespace/sports/src/wrappers/PopularSportEventsWrapper'),
    'PopularSportEventsWrapper'
  ),

  [WRAPPER_TYPES.POPULAR_CYBER_SPORT_EVENTS_WRAPPER]: getAsyncImportWithFlag(
    () =>
      import('@namespace/sports/src/wrappers/PopularCyberSportEventsWrapper'),
    'PopularCyberSportEventsWrapper'
  )
};
