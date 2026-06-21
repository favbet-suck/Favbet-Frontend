import { get } from 'lodash-es';
import { useOtherSettings } from '../../storeSettings';

export const useShowStatistics = (eventStatUrl) => {
  const otherSettings = useOtherSettings();
  const sportConfig = get(otherSettings, 'sports', {});
  const { notAllowedStatistics = [], isShowStatUrl = true } = sportConfig;
  if (isShowStatUrl && eventStatUrl) {
    if (notAllowedStatistics.length) {
      return notAllowedStatistics.every((item) => !eventStatUrl.includes(item));
    }
    return true;
  }

  return false;
};
