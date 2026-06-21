import {
  MODAL_QUERY_PARAMETER_NAME,
  URL_PREFIX
} from '@namespace/helpers/src/constants';
import { useSearchParams } from '../useSearchParams';

export const useIsModalOpenedFromSearchParams = () => {
  const { [MODAL_QUERY_PARAMETER_NAME]: pageInModal } = useSearchParams();
  const isOpenedFromSearchParams = Boolean(pageInModal);

  const paramType = isOpenedFromSearchParams
    ? URL_PREFIX.QUERY
    : URL_PREFIX.HASH;

  return { isOpenedFromSearchParams, paramType };
};
