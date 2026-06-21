import { ENDPOINTS } from '@namespace/endpoints';
import { get, pathToUrl, PLEX_API_PATH } from '@namespace/helpers';

export const getBatchPageConfigPlex = ({ platform, lang, pageUrl }) => {
  const pathUrl = pathToUrl(ENDPOINTS.PLEX.PAGE_CONFIG, {
    plex: PLEX_API_PATH,
    platform,
    lang,
    pageUrl
  });

  return get({
    url: `${pathUrl}?pageUrl=${pageUrl}`,
    mode: 'no-cors',
    headers: {}
  });
};
