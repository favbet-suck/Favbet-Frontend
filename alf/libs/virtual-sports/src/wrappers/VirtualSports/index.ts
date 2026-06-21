import { useGetVirtualSportsFeedName } from '../../hooks/useGetVirtualSportsFeedName';
import { useLoadVirtualSportsData } from '../../hooks/useLoadVirtualSportsData';

const VirtualSports = () => {
  const virtualSportsFeedName = useGetVirtualSportsFeedName();
  useLoadVirtualSportsData({ feedName: virtualSportsFeedName });

  return null;
};

export default VirtualSports;
