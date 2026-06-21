import { useEffect } from 'react';
import { debounce } from 'lodash-es';
import { useGetPlatform } from '@namespace/device';
import { useI18nStore } from '@namespace/i18n';
import getSnippets from '../../api/getSnippets';
import { snippetsActions, useSnippetsStore } from '../../store';
import { SnippetsResponse } from '../../store/types';
import extractSnippets from '../../utils/extractSnippets';

const REQUEST_TIME = 200;

const { SET_SNIPPETS } = snippetsActions;

const getSnippetsDebounced = debounce(
  async (
    ids: string[],
    lang: string,
    platform: string,
    FALLBACK_SNIPPETS: SnippetsResponse | undefined
  ) => {
    try {
      const response = await getSnippets({ ids, lang, platform }, {});
      SET_SNIPPETS(
        extractSnippets({
          snippetIds: ids,
          data: response,
          fallback: FALLBACK_SNIPPETS,
          language: lang
        })
      );
    } catch {
      SET_SNIPPETS(
        extractSnippets({
          snippetIds: ids,
          fallback: FALLBACK_SNIPPETS,
          language: lang
        })
      );
    }
  },
  REQUEST_TIME
);

export const useInitSnippets = () => {
  const { newSnippetIds: snippetIds, fallbackSnippets } = useSnippetsStore([
    'newSnippetIds',
    'fallbackSnippets'
  ]);
  const platform = useGetPlatform();
  const { language } = useI18nStore();

  useEffect(() => {
    if (snippetIds?.length) {
      getSnippetsDebounced(snippetIds, language, platform, fallbackSnippets);
    }
  }, [snippetIds, language, fallbackSnippets, platform]);
};
