import { ENDPOINTS } from '@namespace/endpoints';
import { getResourceFromCms } from '@namespace/helpers';

const { SSR, CSR } = ENDPOINTS.CMS.SEOBATCH;

export const getSeoConfigFromCMS = (route, options) => {
  const { isSSR = false, ...rest } = options ?? {};

  const path = `${isSSR ? SSR : CSR}${route}`;

  return getResourceFromCms(path, rest).catch(() => ({
    data: {}
  }));
};
