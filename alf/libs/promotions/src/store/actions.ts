import { isEmpty } from 'lodash-es';
import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { FFunction } from '@namespace/i18n';
import { getPromotions, getTournaments, getUserBonuses } from '../api';
import { getPromotionsPlex } from '../api/getPromotionsPlex';
import { BONUS_SYSTEM_TYPE } from '../constants';
import getValidBonuses from '../utils/getValidBonuses';
import { Tournament } from './normalize/types';
import { parseTournaments } from './normalize';
import { usePromotionsStore } from './store';
import {
  BonusDetails,
  PromotionsPlexProps,
  PromotionsState,
  PromotionType
} from './types';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

export const actionsCreator = ({
  setState,
  getState
}: BaseStore<PromotionsState>) => ({
  FETCH_PROMOTIONS: async ({
    refetch = false,
    promoIds,
    types,
    language,
    platform
  }: PromotionsPlexProps) => {
    if (!refetch && getState().isPromosLoaded) {
      return;
    }

    const promotions = isUsePlex
      ? await getPromotionsPlex({
          promoIds,
          types,
          language,
          platform
        })
      : await getPromotions();

    setState({
      promotions,
      isPromosLoaded: true,
      isPromoLoadedByFetch: true
    });
  },

  FETCH_RECENTLY_COMPLETED_PROMOTIONS_PLEX: async ({
    promoIds,
    language,
    platform
  }: PromotionsPlexProps) => {
    if (isEmpty(promoIds)) {
      return;
    }

    const promotions = await getPromotionsPlex({
      promoIds,
      language,
      platform
    });

    setState({
      recentlyCompletedPromotions: promotions,
      isPromosLoaded: true
    });
  },

  FETCH_SIMILAR_PROMOTIONS_PLEX: async ({
    promoIds,
    language,
    platform
  }: PromotionsPlexProps) => {
    if (isEmpty(promoIds)) {
      return;
    }

    const promotions = await getPromotionsPlex({
      promoIds,
      language,
      platform
    });

    setState({
      similarPromotions: promotions,
      isPromosLoaded: true
    });
  },

  SET_TIMER_IS_COMPLETED: (isCompleted: boolean) => {
    setState({ isCompleted });
  },

  FETCH_TOURNAMENTS_SERVICE_INFO: async (ids: (string | number)[]) => {
    try {
      setState({ isTournamentsLoading: true });
      const { data }: { data?: { tournaments: Tournament[] } } =
        await getTournaments(ids);
      const parsedTournaments = parseTournaments(data?.tournaments || []);

      const currentState = usePromotionsStore.getState();
      const updatedState: Partial<PromotionsState> = {
        tournaments: {
          ...currentState.tournaments,
          ...parsedTournaments
        },
        isTournamentsLoaded: true,
        isTournamentsLoading: false
      };

      setState(updatedState);
    } catch {
      setState({ isTournamentsLoading: false, isTournamentsLoaded: true });
    }
  },

  RESET_TOURNAMENTS_SERVICE_INFO: () => {
    setState({
      tournaments: [],
      isTournamentsLoaded: false,
      isTournamentsLoading: false
    });
  },

  FETCH_USER_PARTICIPATED_BONUSES: async ({
    promoBonuses,
    f
  }: {
    promoBonuses: PromotionType[];
    f: FFunction;
  }) => {
    try {
      const bonusesTemplateIds = promoBonuses.reduce(
        (
          acc: { crmBonusTemplateIds: number[]; bsBonusTemplateIds: number[] },
          { bonusTemplateId, system }
        ) => {
          if (system === BONUS_SYSTEM_TYPE.CRM) {
            acc.crmBonusTemplateIds.push(Number(bonusTemplateId));
          } else {
            acc.bsBonusTemplateIds.push(Number(bonusTemplateId));
          }

          return acc;
        },
        { crmBonusTemplateIds: [], bsBonusTemplateIds: [] }
      );

      const userParticipatedBonuses = await getUserBonuses(bonusesTemplateIds);
      const normalizedUserBonuses = userParticipatedBonuses.map(
        ({ type, data }) => ({
          ...data,
          bonusSourceType: type,
          bonusTemplateId: data.bonusTemplateId || data.bonusModelId,
          bonusTime: data.bonusTime || data.freespinTime
        })
      );

      promotionsActions.SET_PROMO_BONUSES({
        promoBonuses,
        userParticipatedBonuses: normalizedUserBonuses,
        f
      });
    } catch (e) {
      promotionsActions.SET_PROMO_BONUSES({ promoBonuses: [], f });
      console.warn(e);
    } finally {
      setState({
        isPromoBonusesLoaded: true
      });
    }
  },

  SET_PROMO_BONUSES: ({
    promoBonuses = [],
    userParticipatedBonuses = [],
    f
  }: {
    promoBonuses: PromotionType[];
    userParticipatedBonuses?: BonusDetails[];
    f: FFunction;
  }) => {
    setState({
      bonuses: getValidBonuses(promoBonuses, userParticipatedBonuses, f),
      isPromoBonusesLoaded: true
    });
  }
});

export const promotionsActions = makeActions(
  actionsCreator,
  usePromotionsStore
);
