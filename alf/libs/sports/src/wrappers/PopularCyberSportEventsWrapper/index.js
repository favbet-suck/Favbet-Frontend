import { LINE_KEY } from '../../constants';
import { useCyberSportGetPathParams } from '../../hooks/useCyberSportGetPathParams';
import { useFetchPopularEvents } from '../../hooks/useFetchPopularEvents';
import { useRemoveLine } from '../../hooks/useRemoveLine';

export const PopularCyberSportEventsWrapper = () => {
  const { category: activeCategory, activeSport } =
    useCyberSportGetPathParams();
  const { categoryId } = activeCategory || {};
  const { sportId } = activeSport || {};
  const lineKey = `${LINE_KEY.POPULAR_BETS}-${sportId}`;

  useFetchPopularEvents({
    sportId,
    lineKey,
    categoryId
  });

  useRemoveLine(lineKey);

  return null;
};
