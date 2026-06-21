import { useCallback } from 'react';
import { path } from 'ramda';
import { useSportsSettings } from '@namespace/cms';
import { useCacheLoad } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  useFetchFilter,
  useResetAdvFilterCache
} from '../../components/AdvancedFilter';
import { useGetPathParams } from '../../hooks/useGetPathParams';
import { sportsbookActions, useSportsbookStore } from '../../store';

const { FETCH_CATEGORIES_AND_TOURNAMENTS } = sportsbookActions;

const SportsBook = ({ serviceId }) => {
  const { language } = useI18n();
  const { activeSport } = useGetPathParams(serviceId);
  const { sportId } = activeSport || {};
  const dataCachingTime = useSportsbookStore(
    path(['categoriesAndTournamentsDataState', sportId, 'dataCachingTime'])
  );
  const { timeRangeForAllPeriodByEvents } = useSportsSettings();

  const fetchCategoriesAndTournaments = useCallback(
    () =>
      FETCH_CATEGORIES_AND_TOURNAMENTS({
        lang: language,
        sportId,
        timeRange: timeRangeForAllPeriodByEvents
      }),
    [language, sportId, timeRangeForAllPeriodByEvents]
  );

  useCacheLoad({
    action: fetchCategoriesAndTournaments,
    dataMustBeLoaded: sportId && `${sportId} ${language}`,
    dataCachingTime
  });

  useFetchFilter();
  useResetAdvFilterCache();

  return null;
};

export default SportsBook;
