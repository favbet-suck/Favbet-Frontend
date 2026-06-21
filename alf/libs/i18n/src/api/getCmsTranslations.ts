import { ENDPOINTS } from '@namespace/endpoints';
import { getResourceFromCms, pathToUrl } from '@namespace/helpers';
import { Translations } from '../types/translations';

const { SSR, CSR } = ENDPOINTS.CMS.TRANSLATIONS;

export const getCmsTranslations = (
  lang: string,
  { timeout = 30_000, isSSR = false, ...other } = {}
): Promise<Partial<Translations>> => {
  const path = isSSR ? SSR : CSR;

  const pathUrl = pathToUrl(path, { lang });

  return getResourceFromCms<Translations>(pathUrl, {
    timeout,
    ...other
  });
};
