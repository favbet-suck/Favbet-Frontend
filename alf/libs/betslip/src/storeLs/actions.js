import { uniq } from 'ramda';
import { makeActions } from '@namespace/helpers-store';
import { useBetslipLsStore } from './store';

export const actionsCreator = ({ setState }) => ({
  SET_BASKET_NUMBER: (number) => setState({ basketNumber: number }),

  // TODO: remove this persisted data after adding attribute to check bet is repeated
  SET_BET_IS_REPEATED: (isBetRepeated) =>
    setState({
      isBetRepeated
    }),

  UPDATE_NON_EMPTY_BASKETS: (isNotEmpty) =>
    setState(({ basketNumber, nonEmptyBaskets }) => ({
      nonEmptyBaskets: isNotEmpty
        ? uniq([...nonEmptyBaskets, basketNumber])
        : nonEmptyBaskets.filter((v) => v !== basketNumber)
    }))
});

export const betslipLsStoreActions = makeActions(
  actionsCreator,
  useBetslipLsStore
);
