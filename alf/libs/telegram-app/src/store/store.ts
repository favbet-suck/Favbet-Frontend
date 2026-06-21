import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { TelegramAppState } from './types';

export const initialState: TelegramAppState = {
  initData: null
};

export const useTelegramAppStore = createHookStore(
  STORE_NAMES.TELEGRAM_APP,
  initialState
);
