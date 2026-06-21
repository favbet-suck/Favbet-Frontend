import { SPORT_IDS } from '../../../../constants';
import { useEventField } from '../../../../store';
import Baseball from './Sports/components/Baseball';
import Basketball from './Sports/components/Basketball';
import ShortFootball from './Sports/components/ShortFootball';
import Tennis from './Sports/components/Tennis';
import Volleyball from './Sports/components/Volleyball';

const AdditionalStatistics = ({ eventId }) => {
  const sportId = useEventField(eventId, 'sportId');

  switch (sportId) {
    case SPORT_IDS.PADEL:
    case SPORT_IDS.TENNIS:
      return <Tennis eventId={eventId} />;

    case SPORT_IDS.BASKETBALL:
      return <Basketball eventId={eventId} />;

    case SPORT_IDS.VOLLEYBALL:
      return <Volleyball eventId={eventId} />;

    case SPORT_IDS.BASEBALL:
      return <Baseball eventId={eventId} />;

    case SPORT_IDS.SHORT_FOOTBALL_B2B:
    case SPORT_IDS.SHORT_FOOTBALL:
      return <ShortFootball eventId={eventId} />;

    default:
      return null;
  }
};

export default AdditionalStatistics;
