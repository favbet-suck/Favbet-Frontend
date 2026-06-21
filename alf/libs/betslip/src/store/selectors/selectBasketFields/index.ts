import { pick } from 'ramda';
import { createSelector } from 'reselect';
import { useBetslipSelector } from '../../store';
import type { Basket } from '../../types/basket';
import { selectBasket } from '../inputSelectors';

type BasketKeys = Array<keyof Basket>;

export const selectBasketFields = (fields: BasketKeys = []) =>
  createSelector(selectBasket, pick(fields));

export const useBasketFields = (fields: BasketKeys = []) =>
  useBetslipSelector(selectBasketFields, [fields]);
