import { useCallback, useEffect, useState } from 'react';
import type { DateTime } from 'luxon';
import { useI18n } from '@namespace/i18n';
import { getLiveCalendarEvents } from '../../api/getLiveCalendarEvents';
import { TIME_FILTER_DATA } from '../../components/LiveCalendar/constants';
import { getStartEndTime } from '../../components/LiveCalendar/utils/getStartEndTime';
import { normalizeEvents } from '../../components/LiveCalendar/utils/normalizeEvents';
import { LINE_KEY } from '../../constants';
import { sportsbookActions } from '../../store';

const { ADD_EVENTS, SET_EVENTS } = sportsbookActions;

type Sport = {
  sportId: number;
};

type Event = {
  eventId: number;
};

type GetLiveCalendarEventsResponse = {
  elements: Event[];
  sports: Sport[];
  info: {
    moreEvents: boolean;
  };
};

type TimeFilterData = {
  title: string;
  value: string;
};

export const useLiveCalendarEvents = () => {
  const { language, f, timezone } = useI18n();
  const today = f.getDateTime().startOf('day');
  // States
  const [isEventsLoading, setIsEventsLoading] = useState(false);
  const [sportsList, setSportsList] = useState<Sport[]>([]);
  const [selectedHours, setSelectedHours] = useState<TimeFilterData>(
    TIME_FILTER_DATA[0]
  );
  const [selectedDate, setSelectedDate] = useState(today);
  const [eventsOffset, setEventsOffset] = useState<number>(0);
  const [selectedSports, setSelectedSports] = useState<Sport[]>([]);
  const [isOnlyWithVideo, setIsOnlyWithVideo] = useState(false);

  const resetFilters = useCallback(() => {
    setSelectedHours(TIME_FILTER_DATA[0]);
    setSelectedDate(today);
    setEventsOffset(0);
    setSelectedSports([]);
    setIsOnlyWithVideo(false);
  }, [today]);

  const selectDay = (date: DateTime) => {
    setSelectedDate(date);
    setSelectedHours(TIME_FILTER_DATA[0]);
    setSelectedSports([]);
    setEventsOffset(0);
  };

  const selectHours = (hoursInterval: TimeFilterData) => {
    setSelectedHours(hoursInterval);
    setEventsOffset(0);
  };

  const selectSport = ({ value = [] }: { value: Sport[] }) => {
    setSelectedSports(value);
    setEventsOffset(0);
  };

  const showMore = () => {
    setEventsOffset((prevState) => prevState + 10);
  };

  const setWithVideo = (isWithVideo: boolean) => {
    setEventsOffset(0);
    setIsOnlyWithVideo(isWithVideo);
  };

  useEffect(() => {
    (async () => {
      const { startTime, endTime } = getStartEndTime(selectedHours.value);
      setIsEventsLoading(true);
      try {
        const { elements, sports, info } = (await getLiveCalendarEvents({
          lang: language,
          timezone,
          offset: eventsOffset,
          startTime: `${selectedDate.toISODate()} ${startTime}`,
          endTime: `${selectedDate.toISODate()} ${endTime}`,
          sports: selectedSports.map(Number),
          isOnlyWithVideo
        })) as GetLiveCalendarEventsResponse;

        const normalizedEvents = normalizeEvents({ events: elements, f });

        if (eventsOffset > 0) {
          ADD_EVENTS({
            events: normalizedEvents,
            lineKey: LINE_KEY.LIVE_CALENDAR,
            isAllEventsLoaded: !info.moreEvents,
            limit: undefined
          });
        } else {
          SET_EVENTS({
            events: normalizedEvents,
            lineKey: LINE_KEY.LIVE_CALENDAR,
            isAllEventsLoaded: !info.moreEvents,
            limit: undefined,
            initialEventsLimit: undefined,
            dateFilterValue: undefined
          });
        }

        setSportsList(sports);
      } catch (e) {
        console.error(e);
      }
      setIsEventsLoading(false);
    })();
  }, [
    f,
    selectedDate,
    selectedHours,
    selectedSports,
    isOnlyWithVideo,
    language,
    timezone,
    eventsOffset
  ]);

  return {
    isEventsLoading,
    sportsList,
    date: selectedDate,
    selectedHours,
    selectedSports,
    resetFilters,
    selectDay,
    selectHours,
    selectSport,
    showMore,
    setIsOnlyWithVideo: setWithVideo,
    isOnlyWithVideo
  };
};
