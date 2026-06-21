import { filter, map, pipe, uniq } from 'ramda';
import { createSelector } from 'reselect';
import { shallow } from 'zustand/shallow';
import { PROMOTION_ITEM_TYPES } from '../../../constants';
import { checkIsActivePromo } from '../../../utils';
import { usePromotionsSelector } from '../../store';
import { PromotionsState, PromotionType, Selector } from '../../types';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

export const selectActiveTournamentsIds = (): Selector<number[]> =>
  createSelector(
    (state: PromotionsState) => state.promotions,
    (promotions) =>
      pipe(
        filter((promotion: PromotionType) => {
          return (
            promotion.type === PROMOTION_ITEM_TYPES.TOURNAMENT &&
            promotion.tournamentId != null &&
            !!Number(promotion.tournamentId) &&
            (isUsePlex || promotion.enabled) &&
            checkIsActivePromo(promotion.showFrom, promotion.showTo, false)
          );
        }),
        map((promotion: PromotionType) => Number(promotion.tournamentId)),
        uniq
      )(promotions)
  );

export const useGetActiveTournamentsIds = () =>
  usePromotionsSelector(selectActiveTournamentsIds, [], shallow);
