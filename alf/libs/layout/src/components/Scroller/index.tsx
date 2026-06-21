import { useConfig } from '@namespace/cms';
import { getRootPath } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import PageScroll from './PageScroll';

type Snippet = { id: string; url: string; snippetId: string };

type Config = {
  activeSlideClass?: string;
  animationDuration?: number;
  snippets: Snippet[];
};

const Scroller = ({ id }: { id: string }) => {
  const { config }: { config: Config } = useConfig(id);
  const { snippets = [], activeSlideClass, animationDuration } = config || {};
  const snippetsUrls = snippets.map(({ url }) => url);
  const { pathname } = useLocation();
  const rootPath = getRootPath(pathname);

  const { currentSlide = snippetsUrls[0] } = useRouteParams(
    `${rootPath}/:currentSlide`
  );

  return (
    <PageScroll
      slidesUrls={snippetsUrls}
      defaultSlide={snippetsUrls.indexOf(currentSlide)}
      activeSlideClass={activeSlideClass}
      animationDuration={animationDuration}
      slides={snippets.map(({ snippetId }) => (
        <HTMLSnippet key={snippetId} snippetId={snippetId} />
      ))}
    />
  );
};

export default Scroller;
