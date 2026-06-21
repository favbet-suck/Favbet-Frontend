import { useUserSegmentsIncludes } from '@namespace/segments';
import { SegmentedFeed } from '../../../store/types';

export const usePromotionGamesResolvedCategory = ({
  segmentedFeeds,
  defaultFeedCategory
}: {
  segmentedFeeds: SegmentedFeed[];
  defaultFeedCategory?: string;
}) => {
  const isUserSegmentsIncludes = useUserSegmentsIncludes();

  const matchedSegmentedFeed = segmentedFeeds.find((segmentedFeed) =>
    isUserSegmentsIncludes(segmentedFeed.userSegments)
  );

  if (segmentedFeeds.length > 0 && matchedSegmentedFeed) {
    return matchedSegmentedFeed?.category ?? defaultFeedCategory;
  }

  return defaultFeedCategory;
};
