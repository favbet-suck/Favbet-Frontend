import { useGetUserSegments } from '@namespace/segments';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { useVirtualSportsStore, virtualSportsActions } from '../../../store';
import { useLoadVirtualSportsDataOld } from './index';

const mockUseUserInfoLoaded = useUserInfoLoaded as unknown as jest.Mock;
const mockUseGetUserSegments = useGetUserSegments as unknown as jest.Mock;
const mockUseVirtualSportsStore = useVirtualSportsStore as unknown as jest.Mock;

jest.mock('@namespace/segments', () => ({
  useGetUserSegments: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => ({
  useUserInfoLoaded: jest.fn()
}));

jest.mock('../../../store', () => ({
  useVirtualSportsStore: jest.fn(),
  virtualSportsActions: {
    GET_VIRTUAL_SPORTS_FEED: jest.fn(),
    SET_IS_VIRTUAL_SPORTS_FEED_LOADING: jest.fn()
  }
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true,
    deviceFormFactor: 'desktop'
  })),
  getFormFactor: jest.fn(() => 'desktop')
}));

describe('useLoadVirtualSportsDataOld', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseVirtualSportsStore.mockReturnValue({
      feed: { isLoading: false, isLoaded: false }
    });
    mockUseGetUserSegments.mockReturnValue({ userSegmentsNames: [] });
    mockUseUserInfoLoaded.mockReturnValue({ userInfoLoaded: true });
  });

  const mockedFeedName = 'someFeed';

  const renderUseLoadVirtualSportsData = ({
    feedName
  }: {
    feedName: string;
  }) => {
    return global.renderHookWithProps({
      getHook: () => useLoadVirtualSportsDataOld({ feedName })
    });
  };

  const { SET_IS_VIRTUAL_SPORTS_FEED_LOADING, GET_VIRTUAL_SPORTS_FEED } =
    virtualSportsActions;

  it('should call GET_VIRTUAL_SPORTS_FEED when feed is not loaded and user info is loaded', () => {
    renderUseLoadVirtualSportsData({ feedName: mockedFeedName });

    expect(SET_IS_VIRTUAL_SPORTS_FEED_LOADING).toHaveBeenCalledWith(true);
    expect(GET_VIRTUAL_SPORTS_FEED).toHaveBeenCalledWith({
      platform: 'desktop',
      feedName: mockedFeedName,
      userSegments: []
    });
  });

  it('should not call GET_VIRTUAL_SPORTS_FEED if feed is already loaded', () => {
    mockUseVirtualSportsStore.mockReturnValue({
      feed: { isLoading: false, isLoaded: true }
    });

    renderUseLoadVirtualSportsData({ feedName: mockedFeedName });

    expect(SET_IS_VIRTUAL_SPORTS_FEED_LOADING).not.toHaveBeenCalled();
    expect(GET_VIRTUAL_SPORTS_FEED).not.toHaveBeenCalled();
  });

  it('should not call GET_VIRTUAL_SPORTS_FEED if user info is not loaded', () => {
    mockUseUserInfoLoaded.mockReturnValue({ userInfoLoaded: false });

    renderUseLoadVirtualSportsData({ feedName: mockedFeedName });

    expect(SET_IS_VIRTUAL_SPORTS_FEED_LOADING).not.toHaveBeenCalled();
    expect(GET_VIRTUAL_SPORTS_FEED).not.toHaveBeenCalled();
  });
});
