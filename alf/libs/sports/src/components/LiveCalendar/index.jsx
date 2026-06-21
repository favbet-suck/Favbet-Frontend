import { useEffect } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { COLOR_SCHEME } from '@namespace/themes';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { WidgetWrapper } from '../../common';
import BackHeader from '../../common/BackHeader';
import { LINE_KEY } from '../../constants';
import { useLiveCalendarEvents } from '../../hooks/useLiveCalendarEvents';
import { useEvents, useLineField } from '../../store';
import { EventsLine } from './components/EventsLine';
import { Filters } from './components/Filters';

import styles from './index.module.css';

export const LiveCalendar = () => {
  const logAmplitude = useLogAmplitude();
  const { userInfoLoaded } = useUserInfoLoaded();
  const {
    isEventsLoading,
    sportsList,
    selectDay,
    date,
    selectHours,
    selectedHours,
    selectSport,
    selectedSports,
    setIsOnlyWithVideo,
    isOnlyWithVideo,
    resetFilters,
    showMore
  } = useLiveCalendarEvents();
  const { goBack } = useHistory();
  const { t } = useI18n();
  const events = useEvents({ lineKey: LINE_KEY.LIVE_CALENDAR });
  const isMoreEvents = !useLineField(
    LINE_KEY.LIVE_CALENDAR,
    'isAllEventsLoaded'
  );

  useEffect(() => {
    if (userInfoLoaded) {
      logAmplitude({ actionName: LOG_ACTIONS.SPORTS_BOOK_LIVE_CALENDAR_OPEN });
    }
  }, [userInfoLoaded]);

  return (
    <WidgetWrapper>
      <BackHeader
        containerClassName={styles.backHeader}
        title={t('live.calendar.liveCalendarTitle')}
        arrowBackIcon={
          <Icon
            name="icons/general/nav/back"
            color="line_header_txt"
            size="s"
          />
        }
        showArrowBack={true}
        onBackClick={goBack}
        data-role="live-calendar-back-header"
      />
      <Filters
        intentType={COLOR_SCHEME.PRIMARY}
        sportsList={sportsList}
        selectDay={selectDay}
        date={date}
        selectHours={selectHours}
        selectedHours={selectedHours}
        selectSport={selectSport}
        selectedSports={selectedSports}
        setIsOnlyWithVideo={setIsOnlyWithVideo}
        isOnlyWithVideo={isOnlyWithVideo}
        resetFilters={resetFilters}
      />
      <EventsLine
        events={events}
        isMoreEvents={isMoreEvents}
        showMore={showMore}
        isEventsLoading={isEventsLoading}
        isLiveEvents={true}
        data-role="live-calendar-events"
      />
    </WidgetWrapper>
  );
};
