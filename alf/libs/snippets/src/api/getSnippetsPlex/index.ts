import { ENDPOINTS } from '@namespace/endpoints';
import {
  get,
  pathToUrl,
  PLEX_API_PATH,
  validateScheme
} from '@namespace/helpers';
import {
  SnippetsParamsSchema,
  SnippetsPlexResponse,
  SnippetsPlexResponseSchema
} from '../getSnippets/types';

export const getSnippetsPlex = async ({
  platform,
  lang,
  ids
}: {
  platform?: string;
  lang: string;
  ids: string[];
}): Promise<SnippetsPlexResponse> => {
  validateScheme(
    SnippetsParamsSchema,
    { platform, lang, ids },
    { name: 'getSnippetsPlex' }
  );

  const pathUrl = pathToUrl(ENDPOINTS.PLEX.SNIPPETS, {
    plex: PLEX_API_PATH,
    platform,
    lang
  });

  const res = await get<SnippetsPlexResponse>(
    `${pathUrl}?${ids.map((id) => `id=${id}`).join('&')}`
  );

  validateScheme(SnippetsPlexResponseSchema, res);

  return res;
};
