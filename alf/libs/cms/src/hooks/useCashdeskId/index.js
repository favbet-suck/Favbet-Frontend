import { useMemo } from 'react';
import { getFormFactor, useDeviceStore } from '@namespace/device';
import { useSiteConfig } from '../../storeSettings';

export const useCashdeskId = () => {
  const { deviceFormFactor } = useDeviceStore();
  const { cashdesks = {} } = useSiteConfig();

  return useMemo(
    () => cashdesks[getFormFactor(deviceFormFactor)],
    [deviceFormFactor, cashdesks]
  );
};
