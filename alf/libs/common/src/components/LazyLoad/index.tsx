import { ComponentType, lazy, ReactElement, Suspense } from 'react';
import { ErrorBoundary } from '../../common/ErrorBoundary';
import { ErrorComponent } from './Error';

/**
 * Replacement for "vanilla" @loadable/component, with default & custom error handling.
 * @param {function} componentFn The component to load, in form of "() => import('./some/component')"
 * @param {React.Component} FallbackMessage The message component to show in case of network error
 * @param {React.Component} SuspenseFallback The fallback component to show while loading
 * @returns {React.Component} Suspense-wrapped network-safe component
 * @example
 * // Default export
 * export default lazyComponent(() => import('./views/Checkout'));
 * @example
 * // Named default export (single named export)
 * export default lazyComponent(() =>
 *   import('./views/Checkout').then((module) => module.Checkout)
 * );
 * @example
 * // Named export
 * export const BetDetails2 = lazyComponent(() =>
 *   import('./Details').then((module) => ({ default: module.BetDetails2 }))
 * );
 */

type LazyModule =
  | { default?: ComponentType<unknown> }
  | Record<string, ComponentType<unknown>>
  | ComponentType<unknown>;

const isComponentType = (value: unknown): value is ComponentType<unknown> =>
  typeof value === 'function';

const resolveLazyModule = (module: LazyModule): ComponentType<unknown> => {
  if (typeof module === 'function') {
    return module;
  }

  if (typeof module === 'object' && module !== null) {
    if ('default' in module && isComponentType(module.default)) {
      return module.default;
    }
    const componentEntries = Object.entries(module).filter(
      (entry): entry is [string, ComponentType<unknown>] =>
        isComponentType(entry[1])
    );
    if (componentEntries.length === 1) {
      return componentEntries[0][1];
    }
  }

  throw new globalThis.Error('lazyComponent: Unable to resolve export');
};

export const lazyComponent = (
  componentFn: () => Promise<LazyModule>,
  FallbackMessage: ReactElement | null = <ErrorComponent />,
  SuspenseFallback: ReactElement | null = null
) => {
  const ComponentLazy = lazy(() =>
    componentFn().then((module) => ({ default: resolveLazyModule(module) }))
  );
  return (props: Record<string, unknown>) => (
    <ErrorBoundary displayOnError={FallbackMessage}>
      <Suspense fallback={SuspenseFallback}>
        <ComponentLazy {...props} />
      </Suspense>
    </ErrorBoundary>
  );
};
