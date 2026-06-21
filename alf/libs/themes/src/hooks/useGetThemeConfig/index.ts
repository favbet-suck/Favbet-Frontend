import { ELEMENT_NAMES } from '../../constants';
import { useThemesStore } from '../../store';

export type ElementNames = (typeof ELEMENT_NAMES)[keyof typeof ELEMENT_NAMES];

export const useGetThemeConfig = (componentName: ElementNames) => {
  const { elementsConfig = {} } = useThemesStore();

  return elementsConfig?.[componentName] || {};
};

export default useGetThemeConfig;
