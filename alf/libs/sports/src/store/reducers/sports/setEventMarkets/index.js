import { useSportsbookStore } from '../../../store';

const { setState } = useSportsbookStore;

export const setEventMarkets = ({ eventMarketsData, eventId, lineKey }) =>
  setState((state) => ({
    markets: {
      ...state.markets,
      ...eventMarketsData.reduce(
        (acc, { outcomes = [], ...market }) => ({
          ...acc,
          [market.marketId]: {
            ...market,
            outcomeIds: outcomes.map(({ outcomeId }) => outcomeId)
          }
        }),
        {}
      )
    },
    lines: {
      ...state.lines,
      [lineKey]: {
        ...state.lines[lineKey],
        eventsMarketsIds: {
          [eventId]: eventMarketsData.map(({ marketId }) => marketId)
        }
      }
    },
    outcomes: eventMarketsData.reduce((memo = {}, { outcomes }) => {
      const newOutcomes = outcomes.reduce(
        (acc, outcome) => ({
          ...acc,
          [outcome.outcomeId]: outcome
        }),
        {}
      );
      return {
        ...memo,
        ...newOutcomes
      };
    }, state.outcomes)
  }));
