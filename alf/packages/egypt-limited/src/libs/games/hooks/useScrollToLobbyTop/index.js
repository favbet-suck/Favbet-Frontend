import { useEffect } from 'react';
import { useGetURLFilters } from '@namespace/games';
import { scrollTo, usePrevious } from '@namespace/helpers';

const useScrollToLobbyTop = ({
  casinoType,
  isLobbyFilteredCasinoGames,
  filtersOnScreen
}) => {
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const prevSelectedCategory = usePrevious(selectedCategory);
  const prevSelectedProvider = usePrevious(selectedProvider);

  useEffect(() => {
    // scroll to filter bar after a change of provider / category
    const providerChanged =
      selectedProvider || (!selectedProvider && prevSelectedProvider);

    const categoryChanged =
      selectedCategory || (!selectedCategory && prevSelectedCategory);

    const changedUrlOnLobbyFilteredCasinoGames =
      isLobbyFilteredCasinoGames &&
      !filtersOnScreen &&
      (providerChanged || categoryChanged);

    if (
      changedUrlOnLobbyFilteredCasinoGames ||
      (!isLobbyFilteredCasinoGames && (providerChanged || categoryChanged))
    ) {
      scrollTo({ timeout: 200, behavior: 'smooth' });
    }
  }, [selectedProvider, selectedCategory, isLobbyFilteredCasinoGames]);
};

export default useScrollToLobbyTop;
