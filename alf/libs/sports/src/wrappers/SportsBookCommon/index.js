import { useCallback, useEffect } from 'react';
import { useSportsSettings } from '@namespace/cms';
import { useCacheLoad } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useSetLineView } from '@namespace/user';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { useLineBullet } from '../../hooks/useLineBullet';
import { useRemoveLineOnNavigate } from '../../hooks/useRemoveLineOnNavigate';
import {
  sportsbookActions,
  useSportsBookDataState,
  useSportsbookStore
} from '../../store';

const { FETCH_FAVORITES, FETCH_SPORTS_BOOK_DATA } = sportsbookActions;

const SportsBookCommon = () => {
  const isFavoritesLoaded = useSportsbookStore('isFavoritesLoaded');
  const isLoggedIn = useIsLoggedIn();
  const { isSportsBookDataLoaded, dataCachingTime } = useSportsBookDataState();
  const { language: lang } = useI18n();

  useRemoveLineOnNavigate();
  useLineBullet();
  useSetLineView();
  const { timeRangeForAllPeriodByEvents } = useSportsSettings();

  const action = useCallback(
    () =>
      FETCH_SPORTS_BOOK_DATA({
        lang,
        timeRange: timeRangeForAllPeriodByEvents
      }),
    [lang, timeRangeForAllPeriodByEvents]
  );
  useCacheLoad({
    dataMustBeLoaded: !isSportsBookDataLoaded,
    dataCachingTime,
    action
  });

  useEffect(() => {
    if (isLoggedIn && !isFavoritesLoaded) {
      FETCH_FAVORITES();
    }
  }, [isLoggedIn, isFavoritesLoaded]);

  return null;
};

export default SportsBookCommon;
