import { useDeviceStore } from '../../store';
import { getFormFactor } from '../../utils/getFormFactor';

export const useGetPlatform = () => {
  const { deviceFormFactor } = useDeviceStore();
  const formFactor = getFormFactor(deviceFormFactor);

  return formFactor;
};
