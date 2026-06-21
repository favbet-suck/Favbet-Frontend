import { useThemesStore } from '../../store';

const useThemeHooks = (): Record<string, unknown> => {
  const { hooksConfig = {} } = useThemesStore();
  return hooksConfig;
};

export default useThemeHooks;
