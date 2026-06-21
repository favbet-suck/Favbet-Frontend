import { camelizeKeys } from 'humps';
import { get } from '@namespace/helpers';
import { IApiResponse } from '../../../types';
import { getCMSProviderGames, ICMSProviderGame } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn()
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn((data) => data)
}));

describe('getCMSProviderGames', () => {
  const serviceId = 'provider123';
  const limit = 300;
  const apiResponse: IApiResponse<{ games: ICMSProviderGame[] }> = {
    status: 'success',
    data: { games: [{ game_id: 1, provider_id: 2 } as ICMSProviderGame] }
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call get with the correct URL and default limit', async () => {
    (get as jest.Mock).mockResolvedValueOnce(apiResponse);
    (camelizeKeys as jest.Mock).mockReturnValueOnce(apiResponse);

    const result = await getCMSProviderGames({ serviceId });

    expect(get).toHaveBeenCalledWith(
      `/service/GM/api/providers/${serviceId}/games?limit=${limit}`
    );
    expect(camelizeKeys).toHaveBeenCalledWith(apiResponse);
    expect(result).toEqual(apiResponse);
  });

  it('should call get with a custom limit', async () => {
    const customLimit = 100;
    (get as jest.Mock).mockResolvedValueOnce(apiResponse);
    (camelizeKeys as jest.Mock).mockReturnValueOnce(apiResponse);

    const result = await getCMSProviderGames({ serviceId, limit: customLimit });

    expect(get).toHaveBeenCalledWith(
      `/service/GM/api/providers/${serviceId}/games?limit=${customLimit}`
    );
    expect(result).toEqual(apiResponse);
  });

  it('should handle API errors correctly', async () => {
    const error = new Error('Network Error');
    (get as jest.Mock).mockRejectedValueOnce(error);

    await expect(getCMSProviderGames({ serviceId })).rejects.toThrow(
      'Network Error'
    );
  });
});
