import { ENDPOINTS } from '@namespace/endpoints';
import { getResourceFromCms } from '@namespace/helpers';

const { SSR, CSR } = ENDPOINTS.CMS.BATCH;

export const getBatchConfigFromCMS = ({ route, options }) => {
  const { isSSR = false, ...rest } = options ?? {};

  const path = `${isSSR ? SSR : CSR}${route}`;

  return getResourceFromCms(path, rest);
};
