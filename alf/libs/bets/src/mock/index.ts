export const mockFilter = {
  cardIn: 'all',
  cardOut: 'all',
  cardType: '-1',
  dateOptionId: '2',
  endDate: '2021-11-04',
  page: 1,
  resultStatus: 'all',
  startDate: '2021-11-02'
};

export const mockElements = [
  {
    cardId: 1519177172,
    cardDt: 1635849199,
    cardDtIn: 1635849200,
    cardDtDone: 1635881964,
    cardNumber: 1519177172,
    cardResult: 'win',
    cardResultText: 'Won',
    cardSumIn: '2.00',
    cardSumOut: '2.52',
    cardCurrency: 'UAH',
    cardCalcByHand: 0,
    cardSumWin: '2.52',
    cardCoefType: 'decimal',
    cardcontainerCcType: 1,
    eventEdition: null,
    eventsCount: 1,
    expressEventsCount: 1,
    listOfVariants: null,
    outcomes: [
      {
        carditemResult: 'win',
        carditemResultText: 'Won',
        marketName: '1 X 2',
        marketTemplateId: '1',
        outcomeCoef: 1.26,
        outcomeName: 'Chelsea',
        resultTypeName: 'Full Time'
      }
    ],
    flags: 1024
  }
];

export const mockNormalize = {
  data: {
    1519177172: {
      cardId: 1519177172,
      cardDt: 1635849199,
      cardDtIn: 1635849200,
      cardDtDone: 1635881964,
      cardNumber: 1519177172,
      cardResult: 'win',
      cardResultText: 'Won',
      cardSumIn: '2.00',
      cardSumOut: '2.52',
      cardCurrency: 'UAH',
      cardCalcByHand: 0,
      cardSumWin: '2.52',
      cardCoefType: 'decimal',
      cardcontainerCcType: 1,
      eventEdition: null,
      eventsCount: 1,
      expressEventsCount: 1,
      listOfVariants: null,
      outcomes: [
        {
          carditemResult: 'win',
          carditemResultText: 'Won',
          marketName: '1 X 2',
          marketTemplateId: '1',
          outcomeCoef: 1.26,
          outcomeName: 'Chelsea',
          resultTypeName: 'Full Time'
        }
      ],
      flags: 1024
    }
  },
  ids: [1519177172]
};
