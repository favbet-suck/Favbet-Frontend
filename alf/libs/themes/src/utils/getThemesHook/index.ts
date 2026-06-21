import useThemeHooks from '../../hooks/useThemeHooks';

const getThemesHook = <Args extends unknown[], Return>(
  defaultHook: (...args: Args) => Return,
  name: string
): ((...args: Args) => Return) => {
  return (...args: Args): Return => {
    const hooksConfig = useThemeHooks();
    const hook =
      (hooksConfig[name] as ((...args: Args) => Return) | undefined) ||
      defaultHook;

    return hook(...args);
  };
};

export default getThemesHook;
