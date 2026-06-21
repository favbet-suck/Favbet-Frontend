import { useSportsSettings } from '@namespace/cms';
import { EVENT_STATUS, MODE } from '../../../constants';
import { useEventFields } from '../../../store';
import type { EventId } from '../../../store/types';
import { getSportRadarMatchId } from '../utils';

type UseIsShowScoreboardProps = {
  eventId: EventId;
  isShowScoreboard: boolean;
  isShowSportRadarWidget: boolean;
};

export const useShowScoreboard = ({
  eventId,
  isShowScoreboard,
  isShowSportRadarWidget
}: UseIsShowScoreboardProps) => {
  const { eventEnetStatUrl, serviceId, eventStatusType, scoreboard } =
    useEventFields({
      eventId,
      fields: ['eventEnetStatUrl', 'serviceId', 'eventStatusType', 'scoreboard']
    });
  const { pandascoreUserName, sportRadarUrls, pandascoreUrls } =
    useSportsSettings();

  const isSportRadarUrl = sportRadarUrls?.some((url: string) =>
    eventEnetStatUrl?.includes(url)
  );

  const matchId = isSportRadarUrl
    ? getSportRadarMatchId(eventEnetStatUrl)
    : null;

  if (matchId != null && isShowSportRadarWidget && isSportRadarUrl) {
    return {
      isShowScoreboard,
      isSportRadar: true,
      matchId,
      serviceId
    };
  }

  const isPandascoreUrl = pandascoreUrls?.some((url: string) =>
    eventEnetStatUrl?.includes(url)
  );

  if (isPandascoreUrl && pandascoreUserName) {
    return {
      isShowScoreboard,
      isPandascore: true,
      eventEnetStatUrl
    };
  }

  if (
    serviceId === MODE.IN_PLAY ||
    (eventStatusType === EVENT_STATUS.FINISHED && scoreboard)
  ) {
    return {
      isShowScoreboard: false
    };
  }

  return {
    isShowScoreboard,
    isPrematch: true,
    eventStatusType
  };
};
