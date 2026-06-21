import { parseSearchParams } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { getCleanHash } from '../../utils/getCleanHash';

export const useURLParams = () => {
  const { hash, search } = useLocation();

  const hashParams = new URLSearchParams(getCleanHash(hash));
  const queryParams = new URLSearchParams(search);

  hashParams.forEach((value, key) => {
    queryParams.set(key, value);
  });

  const paramsObject = parseSearchParams(queryParams.toString());

  return { ...paramsObject };
};
