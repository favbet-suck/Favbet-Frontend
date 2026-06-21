import { ENDPOINTS } from '@namespace/endpoints';
import { get, pathToUrl, PLEX_API_PATH } from '@namespace/helpers';
import { Translations } from '../types/translations';

type GetPlexTranslationsProps = {
  platform: string;
  lang: string;
};

export const getPlexTranslations = ({
  platform,
  lang
}: GetPlexTranslationsProps): Promise<Partial<Translations>> => {
  const pathUrl = pathToUrl(ENDPOINTS.PLEX.TRANSLATIONS, {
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
