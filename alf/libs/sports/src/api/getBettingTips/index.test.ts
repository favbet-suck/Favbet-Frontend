import { camelizeKeys } from 'humps';
import { get } from '@namespace/helpers';
import { getBettingTips } from './index';

jest.mock('@namespace/helpers', () => ({
  get: jest.fn()
}));

describe('getBettingTips', () => {
  const mockGet = get as jest.Mock;
  const mockResponse = {
    data: [
      {
        event_id: 1,
        market_template_id: 1,
        result_type_id: 1,
        outcome_type_id: 1,
        market_code: 'MATCH_1X2',
        recommendation_text:
          'Paris Saint‑Germain has won 4 out of 6 last games of this tournament.'
      },
      {
        event_id: 1,
        market_template_id: 1,
        result_type_id: 1,
        outcome_type_id: 1,
        market_code: 'MATCH_1X2',
        recommendation_text:
          'Liverpool has won 4 out of 6 last games of this tournament.'
      }
    ]
  };
  const mockArgs = { eventId: 1, language: 'en' };

  it('post api call should be called with the correct arguments', async () => {
    mockGet.mockResolvedValueOnce(mockResponse);

    await getBettingTips(mockArgs);

    expect(mockGet).toHaveBeenCalledWith(
      '/service/suggester-games/suggester/v3/sport-betting-tips/get?event_id=1&language=en'
    );
  });

  it('should post the correct payload and return camelized response', async () => {
    mockGet.mockResolvedValueOnce(mockResponse);

    const result = await getBettingTips(mockArgs);

    expect(result).toStrictEqual(camelizeKeys(mockResponse));
  });

  it('should handle errors thrown by the post function', async () => {
    const mockError = new Error('Failed to fetch data');
    mockGet.mockRejectedValueOnce(mockError);

    await expect(
      getBettingTips({ eventId: 123, language: 'en' })
    ).rejects.toThrow('Failed to fetch data');
  });
});
