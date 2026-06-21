import { useMemo } from 'react';
import { useGeneralRoutes } from '@namespace/cms';

type ErrorData = {
  errorTextTranslationKey?: string;
  formattedTextTranslationKey?: { type?: string; text: string }[];
  linkTo?: string;
  linkTextTranslationKey?: string;
};

export const useGetGameLaunchError = (): ErrorData | undefined => {
  const routes = useGeneralRoutes();
  const { lobby } = routes;

  return useMemo(
    () => ({
      errorTextTranslationKey:
        'casino.gamecontainer.error.gameBlockedErrorText',
      formattedTextTranslationKey: [
        {
          text: 'casino.gamecontainer.error.gameBlockedErrorText.1'
        },
        { text: 'casino.gamecontainer.error.gameBlockedErrorText.2' }
      ],
      linkTo: lobby,
      linkTextTranslationKey:
        'web.casino.gamecontainer.error.gameBlockedErrorText.button'
    }),
    [lobby]
  );
};
