import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { SegmentedFeedType } from '../../types';
import useGetVirtualSportsSettings from './hooks/useGetVirtualSportsSettings';

export const useGetVirtualSportsFeedName = () => {
  const { defaultFeed, segmentedFeeds = [] as SegmentedFeedType[] } =
    useGetVirtualSportsSettings();
  const isUserSegmentsIncludes = useUserSegmentsIncludes();

  const segmentedFeedsDep = !isEmpty(segmentedFeeds)
    ? segmentedFeeds.join('')
    : segmentedFeeds;

  const segmentedFeedName = useMemo(() => {
    if (isEmpty(segmentedFeeds)) {
      return null;
    }

    const matchSegmentedFeed = segmentedFeeds.find(
      (segmentedFeed: SegmentedFeedType) =>
        isUserSegmentsIncludes(segmentedFeed.userSegments)
    );

    return matchSegmentedFeed?.feedName;
  }, [segmentedFeedsDep, isUserSegmentsIncludes]);

  return segmentedFeedName || defaultFeed;
};
