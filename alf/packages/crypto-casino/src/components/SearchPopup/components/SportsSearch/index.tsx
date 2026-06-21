import { TYPES } from '@namespace/sports/src/components/SportsBookSearch/constants';
import { useSearch } from '@namespace/sports/src/components/SportsBookSearch/hooks/useSearch';
import { Loader } from '../../common/Loader';
import { NotFoundLabel } from '../../common/NotFoundLabel';
import { DefaultScreen } from './components/DefaultScreen';
import { Result } from './components/Result';

export const SportsSearch = ({
  searchQuery,
  onClose
}: {
  searchQuery: string;
  onClose: () => void;
}) => {
  const { searchResults, isSearched, isLoading, totalEventsCount } = useSearch(
    TYPES.ALL,
    searchQuery
  );

  if (isLoading) {
    return <Loader />;
  }

  if (!searchQuery || !isSearched) {
    return <DefaultScreen />;
  }

  if (searchResults && totalEventsCount > 0) {
    return (
      <Result
        searchQuery={searchQuery}
        searchResults={searchResults}
        onClose={onClose}
      />
    );
  }

  return <NotFoundLabel />;
};
