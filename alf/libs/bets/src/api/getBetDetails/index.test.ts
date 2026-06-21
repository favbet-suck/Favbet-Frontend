import { getBetDetails } from './index';

describe('libs/bets/api/getBetDetails', () => {
  it('should call "socketSend" with valid params', () => {
    const socketSend = jest.fn().mockResolvedValue({ data: {} });
    const BET_ID = 'random-betid';

    const data = {
      betId: BET_ID,
      socketSend
    };

    getBetDetails(data);

    const params = {
      cmd: 'bets_history/cardshistory_by_id',
      data: {
        card_id: BET_ID,
        filters: {
          details: false
        }
      }
    };

    expect(socketSend).toHaveBeenNthCalledWith(1, params);
  });

  it('should call "socketSend" with passed truthy "isMultiSystem"', () => {
    const socketSend = jest.fn().mockResolvedValue({ data: {} });
    const BET_ID = 'random-betid';

    const data = {
      betId: BET_ID,
      socketSend,
      isMultiSystem: true
    };

    getBetDetails(data);

    const params = {
      cmd: 'bets_history/cardshistory_by_id',
      data: {
        card_id: BET_ID,
        filters: {
          details: true
        }
      }
    };

    expect(socketSend).toHaveBeenNthCalledWith(1, params);
  });
});
