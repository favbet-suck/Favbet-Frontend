import { prop } from 'ramda';
import { createSelector } from 'reselect';
import { useBetslipSelector } from '../../store';
import type { Basket } from '../../types/basket';
import { selectBasket } from '../inputSelectors';

type BasketKey = keyof Basket;

export const selectBasketField = (key: BasketKey) =>
  createSelector(selectBasket, prop(key));

export const useBasketField = (key: BasketKey) =>
  useBetslipSelector(selectBasketField, [key]);
