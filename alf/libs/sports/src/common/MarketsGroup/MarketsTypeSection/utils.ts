import {
  SORTED_MARKETS__MARKET_TEMPLATE_IDS,
  SORTED_MARKETS__SPORT_IDS
} from '../../../constants';

export type Market = {
  sportId: number;
  outcomeIds: number[];
  marketTemplateId: number;
  marketHasParam?: boolean;
};

export type MarketOutcomes = {
  [key in string]: {
    outcomeParam: number;
    outcomeCoef: number;
  };
};

export const sortMarkets = (
  listOfMarkets: Market[],
  marketsOutcomes: MarketOutcomes
) => {
  const result = [...listOfMarkets];
  const market = listOfMarkets[0];

  if (market?.marketHasParam) {
    result.sort(
      (a, b) =>
        marketsOutcomes[a.outcomeIds[0]].outcomeParam -
        marketsOutcomes[b.outcomeIds[0]].outcomeParam
    );
  }

  if (
    SORTED_MARKETS__SPORT_IDS.includes(market?.sportId) &&
    SORTED_MARKETS__MARKET_TEMPLATE_IDS.includes(market?.marketTemplateId)
  ) {
    result.sort(
      (a, b) =>
        marketsOutcomes[a.outcomeIds[0]].outcomeCoef -
        marketsOutcomes[b.outcomeIds[0]].outcomeCoef
    );
  }

  return result;
};
