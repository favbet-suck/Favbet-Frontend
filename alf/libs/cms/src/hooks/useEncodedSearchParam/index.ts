import { useMemo } from 'react';
import { decodeObjFromUriParam } from '@namespace/helpers';
// eslint-disable-next-line @alf/loop-deps
import { useSearchParams } from '@namespace/router/src/hooks/useSearchParams';

export const useEncodedSearchParam = (
  paramName: string = 'data'
): object | null => {
  const { [paramName]: data } = useSearchParams();

  return useMemo(
    () => decodeObjFromUriParam(Array.isArray(data) ? data[0] : data),
    [data]
  );
};
