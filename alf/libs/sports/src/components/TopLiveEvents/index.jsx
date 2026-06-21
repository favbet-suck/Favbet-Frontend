import { useEffect } from 'react';
import {
  useComponentConfig,
  useIsComponentStillOnItsPage,
  useSportsSettings
} from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useLiteMode } from '@namespace/lite-mode';
import { LINE_KEY } from '../../constants';
import { useRemoveLine } from '../../hooks/useRemoveLine';
import {
  getLineField,
  sportsbookActions,
  useEvents,
  useLineField
} from '../../store';
import { InnerTopLiveEvents } from './components/InnerTopLiveEvents';

const {
  FETCH_TOP_LIVE_EVENTS,
  SET_IS_LINE_CACHED,
  SET_IS_ALL_LINE_EVENTS_LOADED
} = sportsbookActions;

export const TopLiveEvents = () => {
  const { language } = useI18n();
  const {
    pageSize = 3,
    type = 'vertical',
    isShowMore = true
  } = useComponentConfig();
  const liteMode = useLiteMode();
  const lineKey = LINE_KEY.TOP_LIVE_EVENTS;
  const { isShowStatUrl = true } = useSportsSettings();
  const isAllEventsLoaded = useLineField(lineKey, 'isAllEventsLoaded');
  const eventsIds = useEvents({ lineKey, onlyIds: true });
  const checkIsComponentStillOnItsPage = useIsComponentStillOnItsPage();
  const setIsAllEventsLoaded = () => {
    const isLineLoaded = getLineField(lineKey, 'isAllEventsLoaded');
    if (!isLineLoaded) {
      SET_IS_ALL_LINE_EVENTS_LOADED(lineKey, true);
    }
  };
  const fetchTopLiveEvents = () => {
    FETCH_TOP_LIVE_EVENTS({
      language,
      lineKey
    }).finally(setIsAllEventsLoaded);
  };

  useEffect(() => {
    if (language) {
      if (getLineField(lineKey, 'isCached')) {
        SET_IS_LINE_CACHED(false, lineKey);
        setIsAllEventsLoaded();
        return;
      }

      if (!checkIsComponentStillOnItsPage()) {
        return;
      }

      if (!liteMode) {
        fetchTopLiveEvents();
      }
    }
  }, [lineKey, language, checkIsComponentStillOnItsPage, liteMode]);

  useRemoveLine(lineKey, true);

  return (
    <InnerTopLiveEvents
      isEventsLoaded={isAllEventsLoaded}
      fetchTopLiveEvents={fetchTopLiveEvents}
      isShowMore={isShowMore}
      eventsIds={eventsIds}
      lineKey={lineKey}
      type={type}
      pageSize={pageSize}
      isShowStatUrl={isShowStatUrl}
      isLiveEvents={true}
    />
  );
};
