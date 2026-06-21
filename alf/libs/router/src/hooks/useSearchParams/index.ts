import { useMemo } from 'react';
import { parseSearchParams } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';

export const useSearchParams = (): Record<string, string | string[]> => {
  const { search } = useLocation();

  return useMemo(() => parseSearchParams(search), [search]);
};
