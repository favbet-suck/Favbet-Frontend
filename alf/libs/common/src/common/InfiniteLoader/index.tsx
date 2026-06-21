import {
  ElementType,
  ReactElement,
  ReactNode,
  useEffect,
  useMemo,
  useRef
} from 'react';
import { throttle } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useIntersect } from '@namespace/helpers';

import styles from './index.module.css';

type InfiniteLoaderProps = {
  Component?: ElementType;
  className?: string;
  onLoadMore: () => void;
  isLoading?: boolean;
  bottomOffset?: number;
  strobeInterval?: number;
  hasError?: boolean;
  children?: ReactNode;
  'data-role'?: string;
};

export const InfiniteLoader = ({
  Component = Box,
  className,
  onLoadMore,
  isLoading = false,
  bottomOffset = 30,
  strobeInterval = 500,
  hasError,
  children,
  'data-role': dataRole
}: InfiniteLoaderProps): ReactElement => {
  const rootRef = useRef<HTMLElement | null>(null);
  const [setBeaconRef, entry] = useIntersect({
    root: rootRef.current
  });
  const isIntersecting =
    'isIntersecting' in entry ? entry.isIntersecting : false;
  // We need to use refs because throttled function at the end of a timeout will have stale variables, specifically - isAtBottom and onLoadMore.
  const isAtBottomRef = useRef(false);
  const loadMoreRef = useRef<() => void>(onLoadMore);
  const isLoadingRef = useRef(isLoading);

  useEffect(() => {
    loadMoreRef.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    isLoadingRef.current = isLoading;
  }, [isLoading]);

  const loaderFn = useMemo(
    () =>
      // We postpone consecutive updates for at least 500ms so a browser had time to render results and reflect actual 'isAtBottom' state at the moment we call next load.
      throttle(() => {
        if (isAtBottomRef.current && !isLoadingRef.current && !hasError) {
          loadMoreRef.current();
        }
      }, strobeInterval),
    [hasError, strobeInterval]
  );

  useEffect(() => {
    isAtBottomRef.current = isIntersecting;
    loaderFn();
  }, [isIntersecting, loaderFn, isLoading]); // 'isLoading' dep is important here - it's a trigger for consecutive loads at the exact moment when previous load finishes

  return (
    <Component data-role={dataRole || ''} className={className} ref={rootRef}>
      {children}
      <div
        className={styles.beacon}
        ref={setBeaconRef}
        style={{
          bottom: `${bottomOffset}px`
        }}
      />
    </Component>
  );
};
