import { lazy, ReactElement, Suspense, useMemo } from 'react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { InnerHtmlContent } from '@namespace/common';
import { useMetaDataStore } from '@namespace/common/src/store/meta';
import { useLocation } from '@namespace/i18n';
import { HTMLSnippet } from '@namespace/snippets';
import { CollapsedSeoSnippet } from '../CollapsedSeoSnippet';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'pages'
);

const EventDetailsSeoSnippet = lazy(() =>
  import('@namespace/sports/src/components/EventDetailsSeoSnippet').then(
    (m) => ({ default: m.EventDetailsSeoSnippet })
  )
);

const CasinoShowGameSeoSnippet = lazy(() =>
  import(
    '@namespace/games/src/components/GamePlay/components/CasinoShowGameSeoSnippet'
  ).then((m) => ({ default: m.CasinoShowGameSeoSnippet }))
);

type SeoSnippetProps = {
  snippetId: string;
  className?: string;
  onLoaded?: () => void;
};

type ReplaceMap = Record<string, string>;

export const SeoSnippet = ({
  snippetId,
  className,
  onLoaded
}: SeoSnippetProps): ReactElement => {
  const { preMatchEvent, liveEvent, gamePreview } = useGeneralRoutes();
  const { pathname } = useLocation();
  const replacers = useMetaDataStore('replacers');

  const replaceMap = useMemo(
    () =>
      replacers.reduce<ReplaceMap>(
        (acc, replacer, index) => ({
          ...acc,
          [index]: replacer
        }),
        {}
      ),
    [replacers]
  );

  const { collapsedSeoSnippet = false } = useOtherSettings();

  if (pathname.includes(gamePreview)) {
    return (
      <Suspense>
        <CasinoShowGameSeoSnippet snippetId={snippetId} className={className} />
      </Suspense>
    );
  }

  if (pathname.includes(preMatchEvent) || pathname.includes(liveEvent)) {
    return (
      <Suspense>
        <EventDetailsSeoSnippet snippetId={snippetId} className={className} />
      </Suspense>
    );
  }

  if (collapsedSeoSnippet) {
    return (
      <CollapsedSeoSnippet
        snippetId={snippetId}
        className={className}
        onLoaded={onLoaded}
        replaceMap={replaceMap}
      />
    );
  }

  if (isUsePlex) {
    return <InnerHtmlContent className={className} html={snippetId} />;
  }

  return (
    <HTMLSnippet
      snippetId={snippetId}
      className={className}
      onLoaded={onLoaded}
      replaceMap={replaceMap}
    />
  );
};
