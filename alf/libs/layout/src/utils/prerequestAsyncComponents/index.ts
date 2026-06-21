import { ComponentType, lazy } from 'react';

/**
 * Pre-requests and resolves async components defined in a componentTypes.
 * If isUseLazyForRest enabled - rest async components from all components map
 * it wraps into the React.lazy(). Becasue we can have the places where
 * the components are not defined in the page config but they are used
 * on the page. (we are planing to reduse the amoth of such components)
 *
 * @template T
 * @param {T[]} componentTypes - An array of component type identifiers that should be on the page.
 * @param {Record<string, { async?: boolean, request?: () => Promise<any> } | any>} componentsMap -
 * A map where each key corresponds to a component. Components may be either sync or async (with a `request` method).
 *
 * @returns {Promise<Record<T, any>>} A promise that resolves to an object mapping each component type
 * to its resolved component instance.
 */

type ComponentEntry = {
  async: boolean;
  request: () => Promise<ComponentType>;
};

type PrerequestAsyncComponentsResult = Record<string, ComponentType>;

const isAsyncComponent = (component: ComponentType | ComponentEntry) => {
  return 'async' in component;
};

export const prerequestAsyncComponents = async (
  componentTypes: string[],
  componentsMap: Record<string, ComponentEntry | ComponentType>,
  isUseLazyForRest: boolean = false
): Promise<PrerequestAsyncComponentsResult> => {
  // in case where we need to wrap with lazy() the rest of the components
  // we map by all async components
  const allAsyncComponents = Object.keys(componentsMap).filter(
    (type) => isAsyncComponent(componentsMap[type]) && componentsMap[type].async
  );
  const componentsToMap = isUseLazyForRest
    ? allAsyncComponents
    : componentTypes;

  const componentsPromisesResult = await Promise.allSettled(
    componentsToMap.map(async (type) => {
      const component = componentsMap[type];

      // prerequest required async components only
      if (
        componentTypes.includes(type) &&
        isAsyncComponent(component) &&
        component.async
      ) {
        const componentResult = await component.request();

        return { type, component: componentResult };
      }

      // wrapp with lazy() rest async components
      if (isUseLazyForRest && isAsyncComponent(component) && component.async) {
        return {
          type,
          component: lazy(() =>
            component.request().then((c) => ({ default: c }))
          )
        };
      }

      if (typeof component === 'function') {
        return { type, component };
      }

      return null;
    })
  );

  return componentsPromisesResult.reduce<PrerequestAsyncComponentsResult>(
    (acc, result) => {
      if (result.status === 'fulfilled' && result.value !== null) {
        return {
          ...acc,
          [result.value.type]: result.value.component
        };
      }

      if (result.status === 'rejected') {
        console.error(result.reason);
      }

      return acc;
    },
    {}
  );
};
