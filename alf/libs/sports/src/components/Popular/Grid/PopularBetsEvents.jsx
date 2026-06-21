import { LINE_KEY, MODE } from '../../../constants';
import { useGetPathParams } from '../../../hooks/useGetPathParams';
import BasePopularBetsEvents from './BasePopularBetsEvents';

const PopularBetsEvents = ({ id }) => {
  const { activeSport } = useGetPathParams(MODE.PRE_MATCH);
  const { sportId, sportName = '' } = activeSport || {};
  const lineKey = `${LINE_KEY.POPULAR_BETS}-${sportId}`;

  return (
    <BasePopularBetsEvents
      id={id}
      sportId={sportId}
      sportName={sportName}
      lineKey={lineKey}
    />
  );
};

export default PopularBetsEvents;
