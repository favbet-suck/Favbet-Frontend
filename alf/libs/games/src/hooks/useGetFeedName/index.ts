import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useComponentConfig } from '@namespace/cms';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { CasinoTypeUnion } from '../../types';
import { useCasinoSettings } from '../useCasinoSettings';

/* 
  FYI: feed sources by priority (1 - highest | 6 - lowest)
  1 - segmented feed from "opts"
  2 - defaultFeed from "opts"
  3 - segmented feed from casinoSettings
  4 - defaultFeed from casinoSettings
  5 - segmented feed from component config
  6 - defaultFeed from component config
*/

type SegmentedFeed = {
  feedName: string;
  userSegments: string[];
};

type Opts = {
  defaultFeed?: string;
  segmentedFeeds?: SegmentedFeed[];
};

type SegmentedFeeds = SegmentedFeed[];

export const useGetFeedName = (
  casinoType: CasinoTypeUnion | null | undefined,
  opts: Opts = {}
): string => {
  const componentConfig = useComponentConfig();
  const data = useCasinoSettings(casinoType);
  const { segmentedFeeds: casinoSegmentedFeeds, defaultFeed } = data;
  const isUserSegmentsIncludes = useUserSegmentsIncludes();

  const actualDefaultFeed = opts.defaultFeed || defaultFeed;
  const actualSegmentedFeeds = opts.segmentedFeeds || casinoSegmentedFeeds;

  const segmentedFeeds: SegmentedFeeds = [
    actualSegmentedFeeds,
    componentConfig?.segmentedFeeds
  ].find((segmentedFeedSettings) => !isEmpty(segmentedFeedSettings));

  const segmentedFeedsDep = !isEmpty(segmentedFeeds)
    ? segmentedFeeds.join('')
    : segmentedFeeds;

  const segmentedFeedName = useMemo(() => {
    if (isEmpty(segmentedFeeds)) {
      return null;
    }

    const matchSegmentedFeed = segmentedFeeds.find((segmentedFeed) =>
      isUserSegmentsIncludes(segmentedFeed.userSegments)
    );

    return matchSegmentedFeed?.feedName;
  }, [segmentedFeedsDep, isUserSegmentsIncludes]);

  return segmentedFeedName || actualDefaultFeed || componentConfig?.defaultFeed;
};
