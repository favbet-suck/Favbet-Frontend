import { memo, useCallback, useEffect, useState } from 'react';
import { Search } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { useColorScheme } from '@namespace/themes';
import { useSearch } from './hooks/useSearch';
import { TYPES } from './constants';
import SearchLabel from './SearchLabel';
import { SearchResults } from './SearchResults';
import { sanitizeSearchValue } from './utils';

import styles from './index.module.css';

const SportsBookSearch = ({ id, onClick = null }) => {
  const { config = {} } = useConfig(id);
  const { t } = useI18n();
  const { isAutofocus = false, isPopup = true } = config;
  const { isDesktop } = useDeviceStore();
  const [query, setQuery] = useState('');
  const { searchResults, isSearched, totalEventsCount } = useSearch(
    TYPES.ALL,
    query
  );
  const { sportsSearch } = useSearchParams();
  const { colorScheme } = useColorScheme();
  const { selectedColorMode } = colorScheme;
  const logAmplitude = useLogAmplitude();

  const onQueryChange = useCallback((value) => {
    setQuery(sanitizeSearchValue(value));
  }, []);

  useEffect(() => {
    if (sportsSearch) {
      onQueryChange(sportsSearch);
    }
  }, [sportsSearch, selectedColorMode, onQueryChange]);

  const onSearchClick = useCallback(() => {
    if (onClick) {
      onClick();
    }
  }, [logAmplitude, onClick]);

  useEffect(() => {
    if (isSearched) {
      logAmplitude({ actionName: LOG_ACTIONS.SEARCH_INPUT, isMatchPath: true });
    }
  }, [isSearched]);

  const Results = (props) => {
    return (
      <>
        {searchResults && isSearched && (
          <SearchResults
            events={searchResults}
            totalEventsCount={totalEventsCount}
            {...props}
          />
        )}
        {(!query || !isSearched) && !isDesktop && isAutofocus && (
          <SearchLabel />
        )}
      </>
    );
  };

  return (
    <div
      data-role="c-sportsBookSearch"
      className={styles.container}
      onClick={onSearchClick}
    >
      <Search
        setQuery={onQueryChange}
        query={query || ''}
        minQueryLength={0}
        isAutofocus={isAutofocus}
        result={isPopup ? <Results /> : <div />}
        haveToCloseOutsideClick={false}
        placeholder={t('sportsbooksearch.searchplaceholder')}
        classNames={{
          resultsClass: styles.results
        }}
      />
      {!isPopup && <Results query={query || ''} />}
    </div>
  );
};

export default memo(SportsBookSearch);
