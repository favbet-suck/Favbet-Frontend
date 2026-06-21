import { ELEMENT_NAMES } from '../../constants';
import { useThemesStore } from '../../store';
import { propsMerge } from '../propsMerge';

export type ElementNames = (typeof ELEMENT_NAMES)[keyof typeof ELEMENT_NAMES];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getPartnerComponent = <T extends React.ComponentType<any>>(
  DefaultComponent: T,
  name: ElementNames
): T => {
  return ((props: React.ComponentProps<T>) => {
    const { elementsConfig, componentsConfig } = useThemesStore();

    const Component = componentsConfig[name] || DefaultComponent;
    const themeProps = elementsConfig?.[name] ?? {};

    return <Component {...propsMerge(props, themeProps)} />;
  }) as T;
};
