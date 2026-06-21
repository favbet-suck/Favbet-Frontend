import { useThemesStore } from '../../store';
import { FunctionNames } from '../../store/types';

export const useFunctionFromPartnerConfig = <Args extends unknown[], Return>(
  defaultFunction: (...args: Args) => Return,
  name: FunctionNames
): ((...args: Args) => Return) => {
  const { functions } = useThemesStore();

  const handler = functions[name] || defaultFunction;

  return handler as (...args: Args) => Return;
};
