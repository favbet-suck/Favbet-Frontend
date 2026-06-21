import { ihubGet } from '@namespace/helpers';
import { getLaunchGameUrl } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  postAsUriParameters: jest.fn(),
  urlWithParams: jest.fn(),
  ihubGet: jest.fn(() => Promise.resolve({})),
  getLocalStorageValue: jest.fn().mockReturnValue(''),
  LOCAL_STORAGE_KEYS: {}
}));

jest.mock('@namespace/bonuses', () => ({
  jackpotWinsStates: jest.fn().mockReturnValue('')
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn((obj) => obj)
}));

describe('games/hooks/api', () => {
  it('getLaunchGameUrl should return url', async () => {
    const mockFetchResponse = { data: { url: 'url' }, status: true };

    (ihubGet as jest.Mock).mockResolvedValueOnce(mockFetchResponse);

    const result = await getLaunchGameUrl({
      gameId: '7298',
      demo: false,
      locale: 'en-US',
      lobbyUrl: 'https://de1.betinvest.me',
      depositUrl: 'https://de1.betinvest.me/personal-office/balance/sw-deposit',
      platform: 'desktop'
    });

    expect(result.url).toEqual(mockFetchResponse.data.url);
  });

  it('getLaunchGameUrl should return launch url', async () => {
    const mockFetchResponse = {
      data: { url: 'url', directGameUrl: 'directGameUrl' },
      status: true
    };

    (ihubGet as jest.Mock).mockResolvedValueOnce(mockFetchResponse);

    const result = await getLaunchGameUrl({
      gameId: '7298',
      demo: false,
      locale: 'en-US',
      lobbyUrl: 'https://de1.betinvest.me',
      depositUrl: 'https://de1.betinvest.me/personal-office/balance/sw-deposit',
      platform: 'desktop'
    });

    expect(result.launchUrl).toEqual(mockFetchResponse.data.directGameUrl);
  });
});
