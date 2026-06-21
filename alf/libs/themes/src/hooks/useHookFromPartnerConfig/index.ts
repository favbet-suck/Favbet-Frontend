import { useThemesStore } from '../../store';
import { HookNames } from '../../store/types';

export const useHookFromPartnerConfig = <Args extends unknown[], Return>(
  defaultHook: (...args: Args) => Return,
  name: HookNames
): ((...args: Args) => Return) => {
  const { hooksConfig = {} } = useThemesStore();

  const hook = hooksConfig[name] || defaultHook;

  return hook as (...args: Args) => Return;
};
