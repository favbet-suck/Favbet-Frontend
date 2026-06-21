import { ComponentType } from 'react';
import { PageProvider } from '@namespace/cms';
import { Layout } from '../Page/Layout';
import { PageRouterWrapper } from '../PageRouterWrapper';

/**
 * This component enables the rendering of a CMS page within
 * the container of another page. The component overrides the
 * `pathname` for both `PageComponentsProvider` and `PageProvider`,
 * ensuring that the appropriate data is fetched for the desired
 * page to be rendered.
 *
 * Notably, the current implementation does not include a `Wrapper`,
 * meaning that elements such as the `Header` and `Footer` are not present.
 *
 * @example
 * import { PageInContainer } from '@namespace/layout';
 * import { FALLBACK_PAGES } from 'components/Page/api';
 * ...
 * export const LoginPageModal = () => {
 *  ...
 *  return (
 *      ...
 *      <PageInContainer
 *          FALLBACK_PAGES={FALLBACK_PAGES}
 *          pagePath="/login/"
 *      />
 *      ...
 *  );
 *}
 */

type ComponentEntry = {
  async: boolean;
  request: () => Promise<ComponentType>;
};

type PageInContainerProps = {
  FALLBACK_PAGES: Record<string, unknown>;
  initialPageConfig?: Record<string, unknown>;
  pagePath: string;
  componentsMap: Record<string, ComponentEntry | ComponentType>;
};

export const PageInContainer = ({
  pagePath,
  FALLBACK_PAGES,
  componentsMap = {},
  initialPageConfig = {}
}: PageInContainerProps) => (
  <PageProvider pagePath={pagePath} initialPageConfig={initialPageConfig}>
    <PageRouterWrapper
      FALLBACK_PAGES={FALLBACK_PAGES}
      pagePath={pagePath}
      componentsMap={componentsMap}
    >
      <Layout />
    </PageRouterWrapper>
  </PageProvider>
);
