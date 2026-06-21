import { camelizeKeys } from 'humps';
import { get } from '@namespace/helpers';
import { getGamesByLaunchIds, IGetGamesByLaunchIdsResponse } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn()
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn((data) => data)
}));

describe('getGamesByLaunchIds', () => {
  const apiResponse = {
    games: { game1: { id: '1', name: 'Game 1' } },
    providers: { provider1: { id: 'p1', name: 'Provider 1' } }
  } as unknown as IGetGamesByLaunchIdsResponse;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call get with the correct URL without useStatus', async () => {
    const launchIds = ['id1', 'id2'];
    (get as jest.Mock).mockResolvedValueOnce(apiResponse);
    (camelizeKeys as jest.Mock).mockReturnValueOnce(apiResponse);

    await getGamesByLaunchIds(launchIds);

    expect(get).toHaveBeenCalledWith(
      '/adm-gw01/public/gamesByLaunchIds?launchGameIds[]=id1&launchGameIds[]=id2'
    );
    expect(camelizeKeys).toHaveBeenCalledWith(apiResponse);
  });

  it('should call get with the correct URL with useStatus', async () => {
    const launchIds = ['id1', 'id2'];
    (get as jest.Mock).mockResolvedValueOnce(apiResponse);
    (camelizeKeys as jest.Mock).mockReturnValueOnce(apiResponse);

    await getGamesByLaunchIds(launchIds, true);

    expect(get).toHaveBeenCalledWith(
      '/adm-gw01/public/gamesByLaunchIds?status=all&launchGameIds[]=id1&launchGameIds[]=id2'
    );
    expect(camelizeKeys).toHaveBeenCalledWith(apiResponse);
  });

  it('should handle API errors correctly', async () => {
    const error = new Error('Network Error');
    (get as jest.Mock).mockRejectedValueOnce(error);

    await expect(getGamesByLaunchIds(['id1'])).rejects.toThrow('Network Error');
  });
});
