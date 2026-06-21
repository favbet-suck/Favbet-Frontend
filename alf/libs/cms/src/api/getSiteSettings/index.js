import { ENDPOINTS } from '@namespace/endpoints';
import { getResourceFromCms } from '@namespace/helpers';

const { SSR, CSR } = ENDPOINTS.CMS.SITE_SETTINGS;

export const getSiteSettings = (options) => {
  const { isSSR = false, ...rest } = options ?? {};

  const path = isSSR ? SSR : CSR;

  return getResourceFromCms(path, rest);
};
