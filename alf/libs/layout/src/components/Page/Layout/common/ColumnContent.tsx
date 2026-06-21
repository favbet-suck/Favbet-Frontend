import { ComponentType, Suspense, useContext } from 'react';
import {
  ComponentContextProvider,
  PageComponentsContext,
  PageContext,
  STATIC_COMPONENT_TYPES,
  UNIQUE_COMPONENT_TYPES
} from '@namespace/cms';
import { useLayoutStore } from '@namespace/cms/src/storeLayout';
import { ErrorBoundary } from '@namespace/common';
import { IS_WIDGET } from '@namespace/widget';
import { StickyContainer } from './StickyContainer';

export type ColumnContentProps = {
  column?: string[];
  isScrollable?: boolean;
};

type PageContextType = {
  page: {
    layout: {
      type: string;
      columns: string[][];
      columnsWithIndependentScroll: boolean[];
      stickyComponents: string[];
    };
    components: Record<
      string,
      {
        type: string;
        [x: string]: unknown;
      }
    >;
  };
};

export const ColumnContent = ({
  column = [],
  isScrollable
}: ColumnContentProps) => {
  const expandedComponentIds: string[] = useLayoutStore('expandedComponentIds');
  const componentsMap = useContext<
    Record<string, ComponentType<Record<string, unknown>>>
  >(PageComponentsContext);
  const { page } = useContext<PageContextType>(PageContext);
  const { components = {}, layout } = page;
  const { stickyComponents = [] } = layout || {};
  const isExpandedContainer: boolean = expandedComponentIds.some(
    (cmp: string) => column.includes(cmp)
  );
  let filteredComponents = components;
  const componentsArr = Object.entries(components);
  // should be only one component type in Column if component type is in UNIQUE_COMPONENT_TYPES constant
  if (
    componentsArr.some(([, { type }]) => UNIQUE_COMPONENT_TYPES.includes(type))
  ) {
    filteredComponents = componentsArr.reduce<
      Record<string, { type: string; [x: string]: unknown }>
    >((acc, [key, item]) => {
      if (
        UNIQUE_COMPONENT_TYPES.includes(item.type) &&
        Object.values(acc).some(({ type }) => item.type === type)
      ) {
        return acc;
      }

      return {
        ...acc,
        [key]: item
      };
    }, {});
  }

  return (
    <>
      {column.map((componentId: string) => {
        const type = filteredComponents[componentId]?.type?.trim() || '';
        const Content = filteredComponents[componentId]
          ? componentsMap[type]
          : () => <div />;
        const key: string = STATIC_COMPONENT_TYPES.includes(type)
          ? type
          : componentId;

        let RenderedContent;
        if (stickyComponents.includes(componentId)) {
          // NB this is now calculated automatically and property in JSON is deprecated
          const stickyContainerToTop = Boolean(IS_WIDGET) || isScrollable;

          RenderedContent = (
            <StickyContainer stickyContainerToTop={stickyContainerToTop}>
              <Content id={componentId} />
            </StickyContainer>
          );
        } else if (isExpandedContainer) {
          RenderedContent = expandedComponentIds.includes(componentId) ? (
            <Content id={componentId} />
          ) : (
            <div />
          );
        } else {
          RenderedContent = <Content id={componentId} />;
        }

        return (
          RenderedContent && (
            <ErrorBoundary componentId={componentId} key={`content-${key}`}>
              <ComponentContextProvider id={componentId}>
                <Suspense>{RenderedContent}</Suspense>
              </ComponentContextProvider>
            </ErrorBoundary>
          )
        );
      })}
    </>
  );
};
