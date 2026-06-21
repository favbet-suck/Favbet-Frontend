import { useCallback, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useIsLoggedIn } from '@namespace/user/src/store';
import {
  MAX_SEARCHES_ITEM_AMOUNT,
  MIN_GAMES_SEARCH_QUERY_LENGTH
} from '../../constants';
import { CasinoTypeUnion } from '../../types';

type SearchHistoryConfigType = {
  isSearchHistoryActive?: boolean;
  popularSearch: Record<CasinoTypeUnion, string[] | undefined>;
};

type SearchHistoryLocalStorageType = Record<CasinoTypeUnion, string[]>;

const initialLocalStorageValue: SearchHistoryLocalStorageType = {
  all: [],
  casino: [],
  casinoLive: [],
  instantGames: []
};

const getSearchesListData = ({
  isSearchesListActive,
  isLoggedIn,
  searchesHistoryList,
  popularSearchesList
}: {
  isSearchesListActive: boolean;
  isLoggedIn: boolean;
  searchesHistoryList: string[];
  popularSearchesList: string[];
}) => {
  if (!isSearchesListActive) {
    return {
      searchesList: [],
      searchListTitle: ''
    };
  }
  if (!isLoggedIn) {
    return {
      searchesList: popularSearchesList.slice(0, MAX_SEARCHES_ITEM_AMOUNT),
      searchListTitle: 'web.games.search.recommended.search'
    };
  }

  return {
    searchesList: searchesHistoryList.length
      ? searchesHistoryList.slice(0, MAX_SEARCHES_ITEM_AMOUNT)
      : popularSearchesList.slice(0, MAX_SEARCHES_ITEM_AMOUNT),
    searchListTitle: searchesHistoryList.length
      ? 'web.games.search.last.search'
      : 'web.games.search.recommended.search'
  };
};

export const useGetSearchHistory = (
  casinoType: CasinoTypeUnion,
  searchQuery: string
) => {
  const [selectedSearch, setSelectedSearch] = useState('');
  const otherSettings: SearchHistoryConfigType = useOtherSettings();
  const isLoggedIn = useIsLoggedIn();

  const searchesHistoryLocalStorage = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.GAMES_SEARCH_HISTORY,
    initialLocalStorageValue
  );

  const searchesHistoryList = searchesHistoryLocalStorage[casinoType] || [];

  const popularSearchesList = otherSettings?.popularSearch?.[casinoType] || [];

  const { searchesList, searchListTitle } = getSearchesListData({
    isSearchesListActive: !!otherSettings.isSearchHistoryActive,
    isLoggedIn,
    searchesHistoryList,
    popularSearchesList
  });

  const onGameClick = () => {
    if (searchQuery?.length >= MIN_GAMES_SEARCH_QUERY_LENGTH && isLoggedIn) {
      const newSearchHistoryList = [
        searchQuery,
        ...searchesHistoryList.filter(
          (searchItem) => searchItem.toLowerCase() !== searchQuery.toLowerCase()
        )
      ].slice(0, 8);
      setLocalStorageValue(LOCAL_STORAGE_KEYS.GAMES_SEARCH_HISTORY, {
        ...(searchesHistoryLocalStorage ?? {}),
        [casinoType]: newSearchHistoryList
      });
    }
  };

  const onSearchItemClick = useCallback(
    (search: string) => setSelectedSearch(search),
    []
  );
  const resetSelectedSearchItem = useCallback(() => setSelectedSearch(''), []);

  return {
    searchesList,
    onGameClick,
    searchListTitle,
    onSearchItemClick,
    resetSelectedSearchItem,
    selectedSearch
  };
};
