import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';

const useGetBackgroundMenuItemsSetting = () => {
  const otherSettings = useOtherSettings();
  return get(otherSettings, 'backgroundMenuItems', []);
};

export default useGetBackgroundMenuItemsSetting;
