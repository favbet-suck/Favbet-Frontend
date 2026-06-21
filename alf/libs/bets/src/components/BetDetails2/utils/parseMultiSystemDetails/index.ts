type MultiSystemWin = {
  minWin?: number | string;
  maxWin?: number | string;
};

type MultiSystemDetails = {
  minMaxWins?: Record<string, MultiSystemWin>;
  systems?: Record<
    string,
    {
      combinations?: number | string;
      amount?: number | string;
    }
  >;
};

type ParsedMultiSystemRow = Record<string, string[]>;

export const parseMultiSystemDetails = (
  details: MultiSystemDetails = {},
  isMobile = false,
  cardCurrency = ''
): ParsedMultiSystemRow[] => {
  const { minMaxWins = {}, systems = {} } = details;
  const systemsArray = Object.keys(systems)
    .map((played) => ({
      played,
      ...systems[played]
    }))
    .sort((item1, item2) => {
      const num1 = parseInt(item1.played.split('/')[0] || '0', 10);
      const num2 = parseInt(item2.played.split('/')[0] || '0', 10);

      return num1 - num2;
    });

  const played = systemsArray.map((item) => item.played);
  const combinations = systemsArray.map((item) => `${item.combinations ?? ''}`);
  const amount = systemsArray.map((item) => `${item.amount} ${cardCurrency}`);
  const hits = Object.keys(minMaxWins);
  const min = Object.values(minMaxWins).map(
    (item) => `${item.minWin} ${cardCurrency}`
  );
  const max = Object.values(minMaxWins).map(
    (item) => `${item.maxWin} ${cardCurrency}`
  );

  return isMobile
    ? [
        { played, hits },
        { combinations, min },
        { amount, max }
      ]
    : [{ played }, { combinations }, { amount }, { hits }, { min }, { max }];
};
