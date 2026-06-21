import { useCallback } from 'react';
import { formatAsUriParameters } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory } from '../useHistory';
import { useSearchParams } from '../useSearchParams';

type AddSearchParams = (
  newParams: Record<string, string | string[]>,
  newPath?: string,
  isShouldPush?: boolean
) => void;

export const useAddSearchParams = () => {
  const params = useSearchParams();
  const { replace, push } = useHistory();
  const { pathname, hash } = useLocation();

  return useCallback<AddSearchParams>(
    (newParams, newPath, isShouldPush = false) => {
      const search = formatAsUriParameters({ ...params, ...newParams }, true);
      const url = `${newPath ?? pathname}?${search}${hash ? `#${hash}` : ''}`;
      return isShouldPush ? push(url) : replace(url);
    },
    [params, pathname, push, replace, hash]
  );
};
