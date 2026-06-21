import { useDeviceStore } from '@namespace/device';
import { MODE } from '../../../constants';
import { useGetPathParams } from '../../../hooks/useGetPathParams';
import BasePopularEventsCards from './BasePopularEventsCards';

const PreMatchPopularBetsEventsCards = ({ id }) => {
  const { isMobile } = useDeviceStore();
  const { activeSport } = useGetPathParams(MODE.PRE_MATCH);

  if (isMobile && !activeSport) {
    return null;
  }

  return <BasePopularEventsCards id={id} sport={activeSport} />;
};

export default PreMatchPopularBetsEventsCards;
