import { useSettingsStore } from '../store';

export const useGeneralRoutes = () => useSettingsStore().generalRoutes;
