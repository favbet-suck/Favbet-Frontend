import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { DontShowAgainInfo } from '../../types';

export const getNextDaysPeriod = () => {
  const currentDontShowAgainInfo = getLocalStorageValue<DontShowAgainInfo>(
    LOCAL_STORAGE_KEYS.DO_NOT_SHOW_RECOMMENDED_MODAL_INFO
  );

  if (currentDontShowAgainInfo?.dontShowAgainDays === 3) {
    return 30;
  }

  if (currentDontShowAgainInfo?.dontShowAgainDays === 30) {
    return 30;
  }

  return 3;
};
