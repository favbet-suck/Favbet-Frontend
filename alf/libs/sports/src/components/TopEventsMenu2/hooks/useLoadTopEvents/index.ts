import { useCallback, useMemo, useState } from 'react';
import { useDeviceStore } from '@namespace/device';
import { useCacheLoad } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { sportsbookActions, useSportsbookStore } from '../../../../store';
import { parsePreset } from '../../../../store/normalizers';
import getFilteredByDatePresets from '../../utils/getFilteredByDatePresets';

const { FETCH_TOP_PRE_MATCH_EVENTS } = sportsbookActions;

export const useLoadTopEvents = ({
  config = {}
}: {
  config?: Record<string, string | number | boolean>;
}) => {
  const { t, language } = useI18n();
  const { pageType } = useDeviceStore();
  const isUserSegmentsIncludes = useUserSegmentsIncludes();
  const [topEventsLoading, setTopEventsLoading] = useState(false);
  const {
    topPreMatchEvents,
    topPreMatchEventsDataState,
    topEventsDataState,
    topEvents,
    filteredByDatePresets: prevFilteredByDatePresets
  } = useSportsbookStore([
    'topPreMatchEvents',
    'topPreMatchEventsDataState',
    'topEventsDataState',
    'topEvents',
    'filteredByDatePresets'
  ]);

  const { isLoaded, dataCachingTime } = topPreMatchEventsDataState as {
    isLoaded: boolean;
    lang: null | string;
    dataCachingTime: number;
  };

  const filteredByDatePresets = useMemo(
    () =>
      getFilteredByDatePresets({
        config,
        topEvents,
        isUserSegmentsIncludes
      }),
    [config, topEvents, isUserSegmentsIncludes]
  );

  const action = useCallback(async () => {
    setTopEventsLoading(true);
    await FETCH_TOP_PRE_MATCH_EVENTS({
      filteredByDatePresets,
      lang: language
    });
    setTopEventsLoading(false);
  }, [filteredByDatePresets, language]);

  useCacheLoad({
    dataCachingTime,
    dataMustBeLoaded:
      topEventsDataState.isLoaded &&
      !topEventsLoading &&
      (!isLoaded ||
        JSON.stringify(filteredByDatePresets) !==
          JSON.stringify(prevFilteredByDatePresets)),
    action
  });

  const parsedPresets = useMemo(
    () =>
      topPreMatchEvents.map((item) =>
        parsePreset(item, { t, pageType, language })
      ),
    [topPreMatchEvents, t, language, pageType]
  );

  return { parsedPresets, topEventsLoading };
};
