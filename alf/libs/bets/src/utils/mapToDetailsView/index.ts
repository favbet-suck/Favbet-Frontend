type MapToDetailViewParams = {
  ticketId: string | number;
  roundId: string | number;
  roundTime: string;
  ticketTime: string;
  bet: string;
  betType: string;
  moneyOut: number;
  moneyOutTax: number;
  moneyIn: number;
  status: string;
  roundResults: string;
  possibleWinnings: string;
};

export const mapToDetailView = ({
  ticketId,
  roundId,
  roundTime,
  ticketTime,
  bet,
  betType,
  moneyOut,
  moneyOutTax,
  moneyIn,
  status,
  roundResults,
  possibleWinnings
}: MapToDetailViewParams) => ({
  detailInfo: [
    {
      key: 'id',
      value: ticketId
    },
    {
      key: 'roundId',
      value: roundId
    },
    {
      key: 'round',
      value: roundTime
    },
    {
      key: 'datePlayed',
      value: ticketTime
    },
    {
      key: 'numbers',
      value: bet
    },
    {
      key: 'system',
      value: betType
    },
    {
      key: 'stake',
      value: moneyIn
    },
    {
      key: 'grossWin',
      value: moneyOut
    },
    {
      key: 'netWin',
      value: moneyOut - moneyOutTax
    },
    {
      key: 'tax',
      value: moneyOutTax
    },
    {
      key: 'status',
      value: status
    }
  ],
  detailTable: [
    {
      drawnNumbers: roundResults,
      possibleWinnings
    }
  ]
});
