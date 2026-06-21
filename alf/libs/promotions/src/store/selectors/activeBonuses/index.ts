import { always, filter, ifElse, isNil, map, pipe, uniq } from 'ramda';
import { createSelector } from 'reselect';
import { shallow } from 'zustand/shallow';
import { PROMOTION_ITEM_TYPES } from '../../../constants';
import { checkIsActivePromo } from '../../../utils';
import { usePromotionsSelector } from '../../store';
import { PromotionsState, PromotionType, Selector } from '../../types';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

export const selectActiveBonuses = (): Selector<PromotionType[] | []> =>
  createSelector(
    (state: PromotionsState) => state.promotions,
    ifElse(
      isNil,
      always([]),
      pipe(
        filter(
          (promotion: PromotionType) =>
            promotion.type === PROMOTION_ITEM_TYPES.BONUS &&
            !!promotion.bonusTemplateId &&
            (isUsePlex || promotion.enabled) &&
            checkIsActivePromo(promotion.showFrom, promotion.showTo, false)
        ),
        uniq,
        map(
          (promotion: PromotionType): PromotionType => ({
            ...promotion
          })
        )
      )
    )
  );

export const useGetActiveBonuses = () =>
  usePromotionsSelector(selectActiveBonuses, [], shallow);
