import { ComponentType } from 'react';
import { PageProvider } from '@namespace/cms';
import { IS_SERVER_RENDER } from '@namespace/helpers';
import CookieNotification from '../CookieNotification';
import CustomNotification from '../CustomNotification';
import MaintenanceNotification from '../MaintenanceNotification';
import { PageRouterWrapper } from '../PageRouterWrapper';
import PrivacyPolicyConfirm from '../PrivacyPolicyConfirm';
import { pageComponentsMap } from './componentsMap';
import { Layout } from './Layout';
import { PageInModal } from './PageInModal';
import Wrapper from './Wrapper';

type ComponentsMap = {
  [key: string]:
    | ComponentType<unknown>
    | {
        async: boolean;
        request: () => Promise<ComponentType>;
      }
    | (() => null);
};

type FallbackPages = {
  [key: string]: string;
};

export type PageProps = {
  componentsMap?: ComponentsMap;
  FALLBACK_PAGES: FallbackPages;
  STATIC_PAGES_IN_MODAL: {
    [key: string]: ComponentType<unknown>;
  };
  pageWrapperClassName?: string;
  pageContainerClassName?: string;
  headerWrapperClassName?: string;
  modalPageWrapperClassName?: string;
  modalPageOverlayClassName?: string;
  modalPageContentClassName?: string;
  seoSnippetClassName?: string;
  initialPageConfig: unknown;
};

export const Page = ({
  componentsMap = {},
  FALLBACK_PAGES,
  STATIC_PAGES_IN_MODAL,
  pageWrapperClassName = '',
  pageContainerClassName = '',
  headerWrapperClassName = '',
  modalPageWrapperClassName = '',
  modalPageOverlayClassName = '',
  modalPageContentClassName = '',
  seoSnippetClassName = '',
  initialPageConfig
}: PageProps) => {
  const pageComponentsContextMap = { ...pageComponentsMap, ...componentsMap };

  return (
    <>
      <PageProvider initialPageConfig={initialPageConfig}>
        <PageRouterWrapper
          FALLBACK_PAGES={FALLBACK_PAGES}
          componentsMap={pageComponentsContextMap}
        >
          <Wrapper
            headerWrapperClassName={headerWrapperClassName}
            pageWrapperClassName={pageWrapperClassName}
            pageContainerClassName={pageContainerClassName}
            seoSnippetClassName={seoSnippetClassName}
          >
            <Layout />
          </Wrapper>
          <PageInModal
            STATIC_PAGES_IN_MODAL={STATIC_PAGES_IN_MODAL}
            FALLBACK_PAGES={FALLBACK_PAGES}
            componentsMap={pageComponentsContextMap}
            modalPageWrapperClassName={modalPageWrapperClassName}
            modalPageOverlayClassName={modalPageOverlayClassName}
            modalPageContentClassName={modalPageContentClassName}
          />
        </PageRouterWrapper>
      </PageProvider>
      <CustomNotification />
      <CookieNotification />
      {!IS_SERVER_RENDER && <MaintenanceNotification />}
      <PrivacyPolicyConfirm />
    </>
  );
};
