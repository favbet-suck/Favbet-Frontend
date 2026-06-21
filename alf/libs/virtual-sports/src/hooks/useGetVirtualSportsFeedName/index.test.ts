import { isEmpty } from 'lodash-es';
import useGetVirtualSportsSettings from './hooks/useGetVirtualSportsSettings';
import { useGetVirtualSportsFeedName } from './index';

jest.mock('lodash-es', () => ({
  isEmpty: jest.fn()
}));

const mockUserSegmentsIncludes = jest.fn();

jest.mock('@namespace/segments', () => ({
  useUserSegmentsIncludes: jest.fn(() => mockUserSegmentsIncludes)
}));

jest.mock('./hooks/useGetVirtualSportsSettings', () => jest.fn());

describe('useGetVirtualSportsFeedName', () => {
  const mockIsEmpty = isEmpty as unknown as jest.Mock;
  const mockUseGetVirtualSportsSettings =
    useGetVirtualSportsSettings as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderUseGetVirtualSportsFeedName = () => {
    return global.renderHookWithProps({
      getHook: () => useGetVirtualSportsFeedName()
    });
  };

  it('should return defaultFeed if there are no segmentedFeeds', () => {
    const defaultFeed = 'defaultFeed';
    mockUseGetVirtualSportsSettings.mockReturnValue({
      defaultFeed,
      segmentedFeeds: []
    });
    mockIsEmpty.mockReturnValue(true);
    const { result } = renderUseGetVirtualSportsFeedName();

    expect(result.current).toBe(defaultFeed);
  });

  it('should return defaultFeed if no match in segmentedFeeds', () => {
    const defaultFeed = 'defaultFeed';
    const segmentedFeeds = [{ userSegments: ['segment1'], feedName: 'feed1' }];

    mockUseGetVirtualSportsSettings.mockReturnValue({
      defaultFeed,
      segmentedFeeds
    });

    mockUserSegmentsIncludes.mockReturnValue(false);
    mockIsEmpty.mockReturnValue(false);

    const { result } = renderUseGetVirtualSportsFeedName();

    expect(result.current).toBe(defaultFeed);
  });

  it('should return segmentedFeedName if there is a matching segment', () => {
    const defaultFeed = 'defaultFeed';
    const segmentedFeeds = [
      { userSegments: ['segment1'], feedName: 'feed1' },
      { userSegments: ['segment2'], feedName: 'feed2' }
    ];

    mockUseGetVirtualSportsSettings.mockReturnValue({
      defaultFeed,
      segmentedFeeds
    });

    mockUserSegmentsIncludes.mockImplementation((segments) =>
      segments.includes('segment1')
    );

    mockIsEmpty.mockReturnValue(false);

    const { result } = renderUseGetVirtualSportsFeedName();

    expect(result.current).toBe('feed1');
  });
});
