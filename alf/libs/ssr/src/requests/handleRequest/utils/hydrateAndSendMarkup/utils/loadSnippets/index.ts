import { extractSnippets, getSnippets } from '@namespace/snippets';
import { SnippetsResponse } from '@namespace/snippets/src/store/types';
import { Language, SnippetsIds } from '../../../../../../types/types';
import { getRequestId } from '../../../../../../utils/httpContext';

export const loadSnippets = async (
  ids: SnippetsIds,
  lang: Language,
  platform: string,
  FALLBACK_SNIPPETS: SnippetsResponse
): Promise<SnippetsResponse> => {
  const requestId = getRequestId();
  try {
    const response = await getSnippets(
      { ids, lang, platform },
      {
        isSSR: true,
        headers: { 'X-Request-Id': requestId }
      }
    );

    return extractSnippets({
      snippetIds: ids,
      data: response,
      fallback: FALLBACK_SNIPPETS,
      language: lang
    });
  } catch {
    return extractSnippets({
      snippetIds: ids,
      data: {},
      fallback: FALLBACK_SNIPPETS,
      language: lang
    });
  }
};
