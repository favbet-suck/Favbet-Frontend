import type { Init } from '@namespace/helpers-store';
import type { Device } from '../../types';
import { detectDevice } from '../../utils/detectDevice';
import { detectOrientation } from '../../utils/detectOrientation';
import { getScreenType } from '../../utils/getScreenType';

export const init: Init<Device> = (_, ssrState) => () => {
  if (ssrState) {
    const orientation = detectOrientation();
    return { ...ssrState, ...orientation };
  }

  return detectDevice(getScreenType());
};
