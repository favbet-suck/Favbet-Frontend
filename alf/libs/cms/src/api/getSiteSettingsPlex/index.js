import { ENDPOINTS } from '@namespace/endpoints';
import { get, pathToUrl, PLEX_API_PATH } from '@namespace/helpers';

export const getSiteSettingsPlex = async ({ platform, lang }) => {
  const pathUrl = pathToUrl(ENDPOINTS.PLEX.SITE_SETTINGS, {
    plex: PLEX_API_PATH,
    platform,
    lang
  });

  return get({
    url: pathUrl,
    mode: 'no-cors',
    headers: {}
  });
};
