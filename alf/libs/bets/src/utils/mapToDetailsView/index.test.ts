import { mapToDetailView } from './index';

describe('bets/mapToDetailsView', () => {
  it('should return valid object', () => {
    const data = {
      ticketId: 'ticketId',
      roundId: 'roundId',
      roundTime: 'roundTime',
      ticketTime: 'ticketTime',
      bet: 'bet',
      betType: 'betType',
      moneyOut: 111,
      moneyOutTax: 2,
      moneyIn: 2000,
      status: 'status',
      roundResults: 'roundResults',
      possibleWinnings: 'possibleWinnings'
    };
    const result = mapToDetailView(data);
    const expected = {
      detailInfo: [
        {
          key: 'id',
          value: 'ticketId'
        },
        {
          key: 'roundId',
          value: 'roundId'
        },
        {
          key: 'round',
          value: 'roundTime'
        },
        {
          key: 'datePlayed',
          value: 'ticketTime'
        },
        {
          key: 'numbers',
          value: 'bet'
        },
        {
          key: 'system',
          value: 'betType'
        },
        {
          key: 'stake',
          value: 2000
        },
        {
          key: 'grossWin',
          value: 111
        },
        {
          key: 'netWin',
          value: 109
        },
        {
          key: 'tax',
          value: 2
        },
        {
          key: 'status',
          value: 'status'
        }
      ],
      detailTable: [
        {
          drawnNumbers: 'roundResults',
          possibleWinnings: 'possibleWinnings'
        }
      ]
    };

    expect(result).toStrictEqual(expected);
  });
});
