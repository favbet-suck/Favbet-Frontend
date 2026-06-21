// selector is a function!
import { useEffect, useRef, useState } from 'react';
import { identity } from 'ramda';

/**
 * useComputedSelector
 * @param {Array<Array>} storeSelectors
 * @param {Function} calculate
 * @returns {unknown}
 *
 * @example
 *   const calcVal = useComputedSelector(
 *     [
 *       [useAdvFilterStore, prop('filter')],
 *       [useStore2, prop('v2')]
 *     ],
 *     (v1, v2) => Math.floor(v2 / v1)
 *   );
 */

type ComputedSelector = (
  storeSelectors: [],
  calculate: (arg: unknown) => unknown
) => unknown;

type StoreSelector = [
  {
    getState: () => unknown;
    subscribe: (selector: unknown, handler: unknown) => () => unknown[];
  },
  (arg: unknown) => unknown
];

export const useComputedSelector: ComputedSelector = (
  storeSelectors: StoreSelector[],
  calculate = identity
) => {
  const storeSelectorsMapper = ([store, selector]: StoreSelector) =>
    selector(store.getState());

  const values = useRef(storeSelectors.map(storeSelectorsMapper));
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-expect-error
  const [result, setResult] = useState(calculate(...values.current));

  useEffect(() => {
    const onChange = () => {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      const nextResult = calculate(...values.current);

      if (result !== nextResult) {
        setResult(nextResult);
      }
    };

    const createStoreChangeHandler =
      (index: number) => (v: { current: unknown[] }) => {
        values.current[index] = v;
        onChange();
      };

    const unsubFns = storeSelectors.map(
      ([store, selector]: StoreSelector, index) =>
        store.subscribe(selector, createStoreChangeHandler(index))
    );

    return () => {
      for (const unsub of unsubFns) {
        unsub();
      }
    };

    // todo this is not optimal. We should not trigger effect on selector ref change or calculate ref change.
    // See here for possible solution https://github.com/facebook/react/blob/main/packages/use-sync-external-store/src/useSyncExternalStoreWithSelector.js
    // And here for explanation: https://github.com/reactwg/react-18/discussions/86

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calculate, result, ...storeSelectors.flat()]);

  return result;
};
