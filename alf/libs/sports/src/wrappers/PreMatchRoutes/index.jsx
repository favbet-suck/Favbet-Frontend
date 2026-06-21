import { useGeneralRoutes } from '@namespace/cms';
import { MODE } from '../../constants';
import Routes from '../Routes';

const PreMatchRoutes = () => {
  const { preMatchSport } = useGeneralRoutes();

  return <Routes serviceId={MODE.PRE_MATCH} servicePath={preMatchSport} />;
};

export default PreMatchRoutes;
