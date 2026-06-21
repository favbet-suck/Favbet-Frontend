import { SPORT_IDS } from '@namespace/sports';
import { SportEventItem } from '../../../../store/types';
import { Cricket, ECricket, Sport } from './Sports';

const ResultsDetails = ({ eventData }: { eventData: SportEventItem }) => {
  const { sportId, scoreboard } = eventData;

  switch (sportId) {
    case SPORT_IDS.CRICKET:
      return scoreboard ? (
        <Cricket eventData={eventData} />
      ) : (
        <Sport eventData={eventData} />
      );

    case SPORT_IDS.E_CRICKET_B2B:
    case SPORT_IDS.E_CRICKET:
      return scoreboard ? (
        <ECricket eventData={eventData} />
      ) : (
        <Sport eventData={eventData} />
      );

    default:
      return <Sport eventData={eventData} />;
  }
};

export default ResultsDetails;
