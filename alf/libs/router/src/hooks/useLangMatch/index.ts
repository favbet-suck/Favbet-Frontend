import { type PathMatch, useMatch } from 'react-router';
import useHiddenLanguageInUrl from '@namespace/i18n/src/hooks/useHiddenLanguageInUrl';

type UseLangMatchArgs = {
  path?: string;
};

type LangMatchResult = PathMatch<string> | Record<string, unknown>;

export const useLangMatch = ({
  path = '/'
}: UseLangMatchArgs): LangMatchResult => {
  const isHiddenLanguageInUrl = useHiddenLanguageInUrl();

  const matchData = useMatch({
    path: isHiddenLanguageInUrl ? path : `/:lang${path}`
  });

  return matchData || {};
};
