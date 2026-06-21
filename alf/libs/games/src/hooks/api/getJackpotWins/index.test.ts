import { jackpotWinsStates } from '@namespace/bonuses';
import { postAsJson } from '@namespace/helpers';
import { IApiResponseV2, JackpotWin } from '../../../types';
import { getJackpotWins } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  postAsJson: jest.fn(),
  getLocalStorageValue: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    USER_SEGMENTS_FILTER: 'userSegmentsFilterKey'
  },
  SEGMENT_FIELDS: {
    BALANCE_FROM: 'balanceFrom'
  }
}));

jest.mock('@namespace/bonuses', () => ({
  bonusesActions: {},
  jackpotWinsStates: {
    AVAILABLE: 'available',
    ACCEPTED: 'accepted',
    EXPIRED: 'expired'
  }
}));

describe('getJackpotWins', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call post with the correct endpoint with default jackpot statuses and return the results', async () => {
    const defaultPayload = {
      statuses: [
        jackpotWinsStates.ACCEPTED,
        jackpotWinsStates.AVAILABLE,
        jackpotWinsStates.EXPIRED
      ]
    };

    const mockResponse: IApiResponseV2<JackpotWin[]> = {
      status: 'success',
      data: {
        items: [
          {
            id: 1,
            amount: 1000,
            currency: 'USD',
            status: jackpotWinsStates.ACCEPTED
          } as unknown as JackpotWin
        ]
      }
    };

    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getJackpotWins();

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/jackpot-v2/jackpots/get-list',
      defaultPayload
    );

    expect(result).toEqual(mockResponse);
  });

  it('should call post with the correct endpoint with provided jackpot statuses', async () => {
    const customPayload = {
      statuses: [jackpotWinsStates.EXPIRED]
    };

    const mockResponse: IApiResponseV2<JackpotWin[]> = {
      status: 'success',
      data: {
        items: []
      }
    };

    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getJackpotWins(customPayload);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/jackpot-v2/jackpots/get-list',
      customPayload
    );

    expect(result).toEqual(mockResponse);
  });
});
