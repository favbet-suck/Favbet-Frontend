import { useEffect, useRef } from 'react';
import { isEmpty, isEqual } from 'lodash-es';
import { useGetPlatform } from '@namespace/device';
import { useGetExcludedWagerGamesIdList } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { PROMO_TYPES } from '../../constants';
import { useGetActivePromoType } from '../../hooks';
import {
  promotionsActions,
  useGetActiveTournamentsIds,
  useHasTournaments,
  usePromotionsStore
} from '../../store';
import { useGetActiveBonuses } from '../../store/selectors/activeBonuses';

const {
  FETCH_PROMOTIONS,
  FETCH_USER_PARTICIPATED_BONUSES,
  FETCH_TOURNAMENTS_SERVICE_INFO,
  RESET_TOURNAMENTS_SERVICE_INFO,
  SET_PROMO_BONUSES
} = promotionsActions;

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

const PromotionsWrapper = () => {
  const { f, language } = useI18n();
  const isTournamentsLoaded = usePromotionsStore('isTournamentsLoaded');
  const isTournamentsLoading = usePromotionsStore('isTournamentsLoading');
  const isPromoLoadedByFetch = usePromotionsStore('isPromoLoadedByFetch');
  const hasTournaments = useHasTournaments();
  const activeTournamentsIds = useGetActiveTournamentsIds();
  const activePromoType = useGetActivePromoType();
  const isTournamentsPage = activePromoType === PROMO_TYPES.tournament;
  const isLoggedIn = useIsLoggedIn();
  const isBonusesPage = activePromoType === PROMO_TYPES.bonus;
  const promoBonuses = useGetActiveBonuses();
  const platform = useGetPlatform();
  const prevActiveTournamentsIdsRef = useRef<number[]>([]);

  useGetExcludedWagerGamesIdList();

  useEffect(() => {
    if (!isUsePlex) {
      // fetch all promo types (promo/tournaments/bonuses) from CMS
      FETCH_PROMOTIONS({ platform, language });
    }

    return () => {
      RESET_TOURNAMENTS_SERVICE_INFO();
    };
  }, []);

  useEffect(() => {
    if (isBonusesPage && isPromoLoadedByFetch) {
      if (promoBonuses.length && isLoggedIn) {
        FETCH_USER_PARTICIPATED_BONUSES({ promoBonuses, f });
      } else {
        SET_PROMO_BONUSES({ promoBonuses, f });
      }
    }
  }, [promoBonuses, f, isBonusesPage, isLoggedIn, isPromoLoadedByFetch]);

  useEffect(() => {
    if (
      isTournamentsPage &&
      !isEmpty(activeTournamentsIds) &&
      (isUsePlex
        ? !isEqual(activeTournamentsIds, prevActiveTournamentsIdsRef.current)
        : !isTournamentsLoaded) &&
      !isTournamentsLoading &&
      isLoggedIn
    ) {
      FETCH_TOURNAMENTS_SERVICE_INFO(activeTournamentsIds);
      prevActiveTournamentsIdsRef.current = activeTournamentsIds;
    }
  }, [
    isTournamentsPage,
    isTournamentsLoading,
    isTournamentsLoaded,
    activeTournamentsIds,
    isLoggedIn
  ]);

  useEffect(() => {
    if (!isLoggedIn && hasTournaments) {
      RESET_TOURNAMENTS_SERVICE_INFO();
    }
  }, [hasTournaments, isLoggedIn]);

  return null;
};

export default PromotionsWrapper;
