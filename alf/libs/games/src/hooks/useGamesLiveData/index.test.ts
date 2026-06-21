import { useContext } from 'react';
import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { CASINO_TYPE } from '../../constants';
import { gamesStoreActions, useIsFeedDataLoaded } from '../../store';
import { getGamesLiveData } from '../api';
import { useGamesLiveData } from '.';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('../../store', () => ({
  gamesStoreActions: {
    SET_GAMES_LIVE_DATA: jest.fn()
  },
  useIsFeedDataLoaded: jest.fn()
}));

jest.mock('../api', () => ({
  getGamesLiveData: jest.fn()
}));

describe('useGamesLiveData hook', () => {
  const defaultUser = { activeWallet: { currency: 'USD' } };

  const providersLiveDataConfig = {
    defaultCurrency: 'USD',
    casino: {
      intervalSeconds: 10,
      providersServiceIds: ['provider-1'],
      providerPredefinedGames: ['game-1']
    }
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useIsFeedDataLoaded as jest.Mock).mockReturnValue(true);
    (useOtherSettings as jest.Mock).mockReturnValue({
      providersLiveDataConfig
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should not call API if feed is not loaded', () => {
    (useContext as jest.Mock).mockImplementation(() => [
      {
        user: defaultUser
      }
    ]);

    (useIsFeedDataLoaded as jest.Mock).mockReturnValue(false);

    renderHook(() => useGamesLiveData(CASINO_TYPE.CASINO, 'defaultFeedName'));
    expect(getGamesLiveData).not.toHaveBeenCalled();
    expect(gamesStoreActions.SET_GAMES_LIVE_DATA).not.toHaveBeenCalled();
  });

  it('should call API and dispatch SET_GAMES_LIVE_DATA when feed is loaded', async () => {
    (useContext as jest.Mock).mockImplementation(() => [
      {
        user: defaultUser
      }
    ]);

    const apiResponse = {
      data: {
        items: [{ providerId: 'provider-1', id: 'game-1' }]
      }
    };

    (getGamesLiveData as jest.Mock).mockResolvedValue(apiResponse);

    jest.useFakeTimers();

    renderHook(() => useGamesLiveData(CASINO_TYPE.CASINO, 'defaultFeedName'));

    await act(async () => {
      await Promise.resolve();
    });

    expect(getGamesLiveData).toHaveBeenCalledWith({
      providerIds: providersLiveDataConfig.casino.providersServiceIds,
      currency: defaultUser.activeWallet.currency,
      internalGameIds: providersLiveDataConfig.casino.providerPredefinedGames
    });

    const expectedPreparedData = [
      {
        providerId: 'provider-1',
        id: 'game-1'
      }
    ];
    expect(gamesStoreActions.SET_GAMES_LIVE_DATA).toHaveBeenCalledWith(
      expectedPreparedData
    );

    await act(async () => {
      jest.advanceTimersByTime(10 * 1000);
      await Promise.resolve();
    });

    expect(getGamesLiveData).toHaveBeenCalledTimes(2);
  });
});
