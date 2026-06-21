import { useEffect } from 'react';
import { responsibleGamblingActions } from '../../store/actions';
import { STORE_PROPS } from '../../store/constants';
import { useResponsibleGamblingStore } from '../../store/store';

const { FETCH_LIMITS } = responsibleGamblingActions;

export const useFetchLimits = () => {
  const { isLoaded } = useResponsibleGamblingStore(STORE_PROPS.LIMITS_DATA);

  useEffect(() => {
    if (isLoaded) {
      return;
    }

    FETCH_LIMITS().catch((error) => {
      console.error('Failed to fetch limits', error);
    });
  }, [isLoaded]);
};
