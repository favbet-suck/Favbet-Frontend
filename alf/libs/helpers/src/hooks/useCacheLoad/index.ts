import { useEffect } from 'react';
import type { DataCachingTime } from '@namespace/sports/src/store/types';
import { CASHING_PERIOD } from '../../constants';

type Props = {
  dataMustBeLoaded: boolean;
  dataCachingTime?: DataCachingTime;
  action: () => void;
};

const isInvalidCachedData = (dataCachingTime?: DataCachingTime) =>
  dataCachingTime != null
    ? dataCachingTime + CASHING_PERIOD < Date.now()
    : false;

export const useCacheLoad = ({
  dataMustBeLoaded,
  action,
  dataCachingTime
}: Props) => {
  useEffect(() => {
    if (dataMustBeLoaded || isInvalidCachedData(dataCachingTime)) {
      action();
    }
  }, [dataMustBeLoaded, dataCachingTime]);
};
