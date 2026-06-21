import { useState } from 'react';
import { useShowScoreboard } from '../hooks/useShowScoreboard';
import { Pandascore } from '../Pandascore';
import SportRadarWidget from '../SportRadarWidget';
import { PreMatchScoreboard } from './PreMatch';

export const Scoreboards = ({
  eventId,
  isShowScoreboard,
  isShowSportRadarWidget,
  'data-role': dataRole
}) => {
  const [isError, setError] = useState(false);

  const {
    eventEnetStatUrl,
    eventStatusType,
    isPandascore,
    isPrematch,
    isSportRadar,
    matchId,
    serviceId
  } = useShowScoreboard({
    eventId,
    isShowScoreboard,
    isShowSportRadarWidget
  });

  if (isSportRadar && !isError) {
    return (
      <SportRadarWidget
        serviceId={serviceId}
        matchId={matchId}
        eventId={eventId}
        setError={setError}
      />
    );
  }

  if (isPandascore) {
    return <Pandascore src={eventEnetStatUrl} />;
  }

  if (isPrematch) {
    return (
      <PreMatchScoreboard
        eventId={eventId}
        data-role={dataRole}
        eventStatusType={eventStatusType}
      />
    );
  }

  return null;
};
