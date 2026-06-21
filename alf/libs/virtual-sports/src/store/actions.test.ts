import { act } from '@testing-library/react';
import { getGamesFeed } from '@namespace/games';
import { virtualSportsActions } from './actions';
import { parseVsGamesFeed } from './normalize';
import { useVirtualSportsStore } from './store';

const { GET_VIRTUAL_SPORTS_FEED, SET_IS_VIRTUAL_SPORTS_FEED_LOADING } =
  virtualSportsActions;

jest.mock('@namespace/games', () => ({
  getGamesFeed: jest.fn()
}));

jest.mock('./normalize', () => ({
  parseVsGamesFeed: jest.fn()
}));

const mockedGetGamesFeed = getGamesFeed as jest.MockedFunction<
  typeof getGamesFeed
>;

describe('virtualSportsActions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('GET_VIRTUAL_SPORTS_FEED: should handle successful feed fetch', async () => {
    const feedName = 'testFeed';
    const platform = 'desktop';
    const userSegments = ['segment1'];
    const mockRequestData = { someKey: 'someValue' };

    mockedGetGamesFeed.mockResolvedValue(mockRequestData as never);

    await act(() =>
      GET_VIRTUAL_SPORTS_FEED({
        platform,
        feedName,
        userSegments
      })
    );

    expect(getGamesFeed).toHaveBeenCalled();
    expect(parseVsGamesFeed).toHaveBeenCalled();
    expect(useVirtualSportsStore.setState).toHaveBeenCalled();
  });

  it('GET_VIRTUAL_SPORTS_FEED: should handle error when fetching feed', async () => {
    const feedName = 'testFeed';
    const platform = 'desktop';
    const userSegments = ['segment1'];

    const mockError = new Error('Test error');
    mockedGetGamesFeed.mockRejectedValue(mockError);

    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

    await GET_VIRTUAL_SPORTS_FEED({
      platform,
      feedName,
      userSegments
    });

    expect(getGamesFeed).toHaveBeenCalledWith({
      feedNames: feedName,
      platform,
      userSegments
    });
    expect(consoleErrorSpy).toHaveBeenCalledWith(mockError);
    expect(useVirtualSportsStore.setState).not.toHaveBeenCalled();

    consoleErrorSpy.mockRestore();
  });

  it('SET_IS_VIRTUAL_SPORTS_FEED_LOADING', () => {
    const isLoading = true;

    SET_IS_VIRTUAL_SPORTS_FEED_LOADING(isLoading);

    expect(useVirtualSportsStore.getState).toHaveBeenCalled();
    expect(useVirtualSportsStore.setState).toHaveBeenCalled();
  });
});
