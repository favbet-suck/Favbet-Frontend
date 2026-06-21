export { FORM_FACTORS_MAP, LANDSCAPE, PORTRAIT } from './constants';
export { useGetPlatform } from './hooks/useGetPlatform';
export { useResizeObserver } from './hooks/useResizeObserver';
export { useScreenSize } from './hooks/useScreenSize';
export { useUpdateDeviceStore } from './hooks/useUpdateDeviceStore';
export { useDeviceStore } from './store';
export type * from './types';
export {
  type DeviceInfoOptions,
  getDeviceInfoOptions
} from './utils/getDeviceInfoOptions';
export { getFormFactor } from './utils/getFormFactor';
