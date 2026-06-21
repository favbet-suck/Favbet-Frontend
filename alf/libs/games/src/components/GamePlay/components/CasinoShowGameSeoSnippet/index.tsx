import { FC } from 'react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { InnerHtmlContent } from '@namespace/common';
import { useMatchPath, useSearchParams } from '@namespace/router';
import { getSnippetWithParams, HTMLSnippet } from '@namespace/snippets';
import { REAL_MODE } from '../../../../constants';
import { useGetGame } from '../../../../store';
import { resolveChoicePatterns } from '../../utils/resolveChoicePatterns';

interface CasinoShowGameSeoSnippetProps {
  snippetId: string;
  className?: string;
}

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'pages'
);

const getCasinoGamePath = (gamePreview: string) =>
  `/:service${gamePreview}/:provider/:gameCode/*`;

export const CasinoShowGameSeoSnippet: FC<CasinoShowGameSeoSnippetProps> = ({
  snippetId,
  className
}) => {
  const { casinoShowGameSEOSnippet = false, showSeoSnippetOnRealMode = false } =
    useOtherSettings();

  const { gamePreview } = useGeneralRoutes();
  const path = getCasinoGamePath(gamePreview);
  const match = useMatchPath([path], { isReturnFullMatch: true });
  const searchParams = useSearchParams();

  const gameData = useGetGame(match?.params?.gameCode);

  const paramsMap = {
    0: gameData?.gameName,
    1: gameData?.providerName,
    2: gameData?.gameId,
    3: gameData?.providerId
  };

  if (!casinoShowGameSEOSnippet) {
    return null;
  }

  if (!showSeoSnippetOnRealMode && searchParams?.playMode === REAL_MODE) {
    return null;
  }

  if (isUsePlex) {
    return (
      <InnerHtmlContent
        className={className}
        html={resolveChoicePatterns(
          getSnippetWithParams({ html: snippetId, paramsMap })
        )}
      />
    );
  }

  return (
    <HTMLSnippet
      snippetId={snippetId}
      className={className}
      replaceMap={paramsMap}
      transform={resolveChoicePatterns}
    />
  );
};
