import { useSettingsStore } from '../store';

export const usePaymentsSettings = () => useSettingsStore().payments;
