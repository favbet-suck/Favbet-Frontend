import { ENDPOINTS } from '@namespace/endpoints';
import { formatAsUriParameters, getResourceFromCms } from '@namespace/helpers';
import { validateScheme } from '@namespace/helpers/src/utils/validateSchema';
import { getSnippetsPlex } from '../getSnippetsPlex';
import {
  SnippetsOptions,
  SnippetsParams,
  SnippetsParamsSchema,
  SnippetsPlexResponse,
  SnippetsResponse,
  SnippetsResponseSchema
} from './types';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'snippets'
);

const { SSR, CSR } = ENDPOINTS.CMS.SNIPPETS;

const transformPlexToCmsFormat = (
  plexResponse: SnippetsPlexResponse = {},
  lang: string
): SnippetsResponse => {
  const snippets: SnippetsResponse = {};

  for (const [snippetId, content] of Object.entries(plexResponse)) {
    snippets[snippetId] = { [lang]: content };
  }

  return snippets;
};

const getSnippets = async (
  params: SnippetsParams,
  options: SnippetsOptions
): Promise<SnippetsResponse> => {
  validateScheme(SnippetsParamsSchema, params, { name: 'getSnippets' });

  const { ids, lang, platform } = params;

  const formattedParams = formatAsUriParameters(
    {
      snippetIds: ids,
      lang
    },
    true
  );

  const getResourceOptions = {
    headers: options.headers,
    logger: options.logger
  };

  const pathPortion = `${options?.isSSR ? SSR : CSR}${
    formattedParams ? `?${formattedParams}` : ''
  }`;

  const res = isUsePlex
    ? transformPlexToCmsFormat(
        await getSnippetsPlex({ platform, lang, ids }),
        lang
      )
    : await getResourceFromCms<SnippetsResponse>(
        pathPortion,
        getResourceOptions
      );

  validateScheme(SnippetsResponseSchema, res);

  return res;
};

export default getSnippets;
