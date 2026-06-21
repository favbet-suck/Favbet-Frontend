import { useGeneralRoutes } from '@namespace/cms';
import { MODE } from '../../constants';
import Routes from '../Routes';

const LiveRoutes = () => {
  const { liveSport } = useGeneralRoutes();

  return <Routes serviceId={MODE.IN_PLAY} servicePath={liveSport} />;
};

export default LiveRoutes;
