import { useIsLoggedIn } from '@namespace/user/src/store';
import {
  useGetIsRecentlyPlayedLoaded,
  useGetIsRecommendedGamesLoaded
} from '../../store';

export const useIsScrollToPrevPositionEnabled = ({
  isScrollToPrevPositionEnabledInitial,
  showRecentlyPlayedCategory,
  showRecommendedCategory,
  suggesterServiceEntityName
}: {
  isScrollToPrevPositionEnabledInitial: boolean;
  showRecommendedCategory?: boolean;
  showRecentlyPlayedCategory?: boolean;
  suggesterServiceEntityName: string;
}) => {
  const isLoggedIn = useIsLoggedIn();
  const isRecommendedGamesLoaded = useGetIsRecommendedGamesLoaded(
    suggesterServiceEntityName
  );

  const isRecentlyPlayedLoaded = useGetIsRecentlyPlayedLoaded(
    suggesterServiceEntityName
  );

  if (isLoggedIn) {
    const meetsRecommendedCondition =
      !showRecommendedCategory ||
      (showRecommendedCategory && isRecommendedGamesLoaded);

    const meetsRecentlyPlayedCondition =
      !showRecentlyPlayedCategory ||
      (showRecentlyPlayedCategory && isRecentlyPlayedLoaded);

    return (
      isScrollToPrevPositionEnabledInitial &&
      meetsRecommendedCondition &&
      meetsRecentlyPlayedCondition
    );
  }
  return isScrollToPrevPositionEnabledInitial;
};
