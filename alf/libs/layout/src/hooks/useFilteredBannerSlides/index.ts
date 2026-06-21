import { useCallback, useMemo } from 'react';
import { useI18n } from '@namespace/i18n';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { BannerSlide, UseFilteredBannerSlidesProps } from './types';

export const useFilteredBannerSlides = ({
  slides = [],
  showOnlyFirstSlide = false
}: UseFilteredBannerSlidesProps): BannerSlide[] => {
  const { f } = useI18n();
  const filterSegments = useUserSegmentsIncludes();

  const filterByShowTime = useCallback(
    ({ from, to }: { from: string | null; to: string | null }): boolean => {
      if (from || to) {
        return f.localTimeIsActual(from ?? '', to ?? '', f.getDateTime);
      }
      return true;
    },
    [f]
  );

  return useMemo(() => {
    const filtered = slides.filter(
      (slide) =>
        filterByShowTime({ from: slide.from ?? '', to: slide.to ?? '' }) &&
        filterSegments(slide.userSegments)
    );
    return showOnlyFirstSlide ? [filtered[0]] : filtered;
  }, [slides, showOnlyFirstSlide, filterByShowTime, filterSegments]);
};
