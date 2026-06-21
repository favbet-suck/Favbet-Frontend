import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';

const useGetVirtualSportsSettings = () => {
  const otherSettings = useOtherSettings();
  return get(otherSettings, 'virtualSportsSettings', {});
};

export default useGetVirtualSportsSettings;
