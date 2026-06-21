import { get } from 'lodash-es';
import { useOtherSettings } from './otherSettings';

export const useGetInHouseJackpotSettings = () => {
  const otherSettings = useOtherSettings();
  return get(otherSettings, 'inHouseJackpot', {});
};
