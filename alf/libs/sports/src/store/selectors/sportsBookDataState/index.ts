import { useMemo } from 'react';
import { useI18n } from '@namespace/i18n';
import { useSportsbookStore } from '../../store';
import type { SportsBook } from '../../types';

export const selectSportsBookDataState = () => (state: SportsBook) =>
  state.sportDataState;

// TODO SHARED STATE
export const useSportsBookDataState = () => {
  const { language } = useI18n();
  const { isLoaded, lang, dataCachingTime } = useSportsbookStore(
    selectSportsBookDataState()
  );

  return useMemo(
    () => ({
      isSportsBookDataLoaded: isLoaded && lang === language,
      dataCachingTime
    }),
    [isLoaded, lang, language, dataCachingTime]
  );
};
