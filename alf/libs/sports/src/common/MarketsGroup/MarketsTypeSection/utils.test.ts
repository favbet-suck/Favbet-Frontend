import { type Market, type MarketOutcomes, sortMarkets } from './utils';

describe('sortMarkets', () => {
  it('should sort markets by outcomeParam if marketHasParam is set', () => {
    const markets = [
      { marketHasParam: true, outcomeIds: [1] },
      { marketHasParam: true, outcomeIds: [3] },
      { marketHasParam: true, outcomeIds: [2] }
    ] as Market[];
    const outcomesByIds: MarketOutcomes = {
      1: { outcomeParam: 3, outcomeCoef: 1 },
      2: { outcomeParam: 2, outcomeCoef: 1 },
      3: { outcomeParam: 1, outcomeCoef: 1 }
    };

    const result = sortMarkets(markets, outcomesByIds);
    const expected = [
      { marketHasParam: true, outcomeIds: [3] },
      { marketHasParam: true, outcomeIds: [2] },
      { marketHasParam: true, outcomeIds: [1] }
    ] as Market[];

    expect(result).toEqual(expected);
  });

  it('should sort markets by outcomeCoef for specific sportIds and marketTemplateIds', () => {
    const markets = [
      { sportId: 22, marketTemplateId: 848, outcomeIds: [1] },
      { sportId: 22, marketTemplateId: 848, outcomeIds: [3] },
      { sportId: 22, marketTemplateId: 848, outcomeIds: [2] }
    ] as Market[];
    const outcomesByIds: MarketOutcomes = {
      1: { outcomeParam: 1, outcomeCoef: 3 },
      2: { outcomeParam: 1, outcomeCoef: 2 },
      3: { outcomeParam: 1, outcomeCoef: 1 }
    };

    const result = sortMarkets(markets, outcomesByIds);
    const expected = [
      { sportId: 22, marketTemplateId: 848, outcomeIds: [3] },
      { sportId: 22, marketTemplateId: 848, outcomeIds: [2] },
      { sportId: 22, marketTemplateId: 848, outcomeIds: [1] }
    ] as Market[];

    expect(result).toEqual(expected);
  });

  it('should not sort otherwise', () => {
    const markets = [
      { outcomeIds: [1] },
      { outcomeIds: [3] },
      { outcomeIds: [2] }
    ] as Market[];
    const outcomesByIds: MarketOutcomes = {
      1: { outcomeParam: 3, outcomeCoef: 3 },
      2: { outcomeParam: 2, outcomeCoef: 2 },
      3: { outcomeParam: 1, outcomeCoef: 1 }
    };

    const result = sortMarkets(markets, outcomesByIds);
    const expected = [
      { outcomeIds: [1] },
      { outcomeIds: [3] },
      { outcomeIds: [2] }
    ] as Market[];

    expect(result).toEqual(expected);
  });

  it('should not change initial markets order', () => {
    const markets = [
      { marketHasParam: true, outcomeIds: [1] },
      { marketHasParam: true, outcomeIds: [3] },
      { marketHasParam: true, outcomeIds: [2] }
    ] as Market[];
    const marketsCopy = [...markets];
    const outcomesByIds: MarketOutcomes = {
      1: { outcomeParam: 3, outcomeCoef: 1 },
      2: { outcomeParam: 2, outcomeCoef: 1 },
      3: { outcomeParam: 1, outcomeCoef: 1 }
    };

    sortMarkets(markets, outcomesByIds);

    expect(markets).toEqual(marketsCopy);
  });
});
