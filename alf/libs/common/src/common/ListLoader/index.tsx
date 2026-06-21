import { ReactElement, ReactNode, useEffect } from 'react';
import { useIntersect } from '@namespace/helpers';

type ListLoaderProps = {
  currentPage?: number;
  totalPages?: number;
  setPage?: (page: number) => void;
  className?: string;
  isBackendPagination?: boolean;
  isLastPage?: boolean;
  children: ReactNode;
};

export const ListLoader = ({
  currentPage = 1,
  totalPages = 1,
  setPage = () => {},
  className = '',
  isBackendPagination = false,
  isLastPage = false,
  children
}: ListLoaderProps): ReactElement => {
  const [bottomRef, entry] = useIntersect({});
  const isIntersecting =
    'isIntersecting' in entry ? entry.isIntersecting : false;

  useEffect(() => {
    if (
      ((totalPages !== currentPage && totalPages > 1) ||
        (isBackendPagination && !isLastPage)) &&
      isIntersecting
    ) {
      setPage(currentPage + 1);
    }
  }, [isIntersecting]);

  return (
    <div className={className}>
      {children}
      <div ref={bottomRef} />
    </div>
  );
};
