import { get } from '@namespace/helpers';
import { IGamesProvider } from '../../../types';
import { getProviders } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn()
}));

describe('getProviders', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call get with the correct endpoint and return the list of providers', async () => {
    const mockResponse: IGamesProvider[] = [
      {
        providerName: 'provider1',
        providerId: 'provider2',
        serviceId: 'provider2'
      },
      {
        providerName: 'provider2',
        providerId: 'provider2',
        serviceId: 'provider2'
      }
    ];

    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getProviders();

    expect(get).toHaveBeenCalledWith('/adm-gw01/public/gamesProviders');
    expect(result).toEqual(mockResponse);
  });

  it('should return an empty array if no providers are returned', async () => {
    const mockResponse: IGamesProvider[] = [];
    (get as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getProviders();

    expect(get).toHaveBeenCalledWith('/adm-gw01/public/gamesProviders');
    expect(result).toEqual([]);
  });
});
