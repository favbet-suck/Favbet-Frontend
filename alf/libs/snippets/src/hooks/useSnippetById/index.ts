import { useEffect, useState } from 'react';
import { useI18n } from '@namespace/i18n';
import { snippetsActions, useSnippetsStore } from '../../store';
import { getSnippetWithParams } from '../../utils/getSnippetWithParams';

const { GET_SNIPPET } = snippetsActions;

type UseSnippetByIdProps = {
  snippetId: string;
  onLoaded?: (loaded: boolean) => void;
  replaceMap?: Record<string, string>;
};

export const useSnippetById = ({
  snippetId,
  onLoaded = () => {},
  replaceMap
}: UseSnippetByIdProps) => {
  const { language } = useI18n();
  const [isSnippetLoaded, setIsSnippetLoaded] = useState(false);
  const { snippets } = useSnippetsStore(['snippets']);
  const isSnippetInList = snippets && Object.keys(snippets).includes(snippetId);

  let html: string | undefined = snippets && snippets[snippetId]?.[language];

  useEffect(() => {
    if (!html && snippetId) {
      GET_SNIPPET(snippetId);
    }
  }, [snippetId, html]);

  useEffect(() => {
    if (html && !isSnippetLoaded) {
      setIsSnippetLoaded(true);
      onLoaded(true);
    } else if (!html && !isSnippetLoaded && isSnippetInList) {
      setIsSnippetLoaded(true);
      onLoaded(false);
    }
  }, [html, isSnippetLoaded, onLoaded, isSnippetInList]);

  if (replaceMap && html) {
    html = getSnippetWithParams({
      html,
      paramsMap: replaceMap
    });
  }

  return html;
};
