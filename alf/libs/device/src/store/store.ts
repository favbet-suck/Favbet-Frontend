import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { Device } from '../types';
import { init } from './init';

export const initialState = {} as Device;

export const useDeviceStore = createHookStore(
  STORE_NAMES.DEVICE,
  initialState,
  null,
  init,
  true
);
