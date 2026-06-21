import { ComponentType, Suspense, useRef } from 'react';
import clsx from 'clsx';
import { Box, Overlay } from '@alf/uikit';
import { ModalProvider, useGeneralRoutes } from '@namespace/cms';
import { Loader, useFixScroll } from '@namespace/common';
import { MODAL_QUERY_PARAMETER_NAME } from '@namespace/helpers';
import { useURLParams } from '@namespace/router';
import { PageInContainer } from '../../PageInContainer';

import styles from './index.module.css';

type FallbackPages = {
  [key: string]: string;
};

export type PageInModalProps = {
  componentsMap: {
    [key: string]:
      | ComponentType<unknown>
      | {
          async: boolean;
          request: () => Promise<ComponentType>;
        }
      | (() => null);
  };
  FALLBACK_PAGES: FallbackPages;
  STATIC_PAGES_IN_MODAL: {
    [key: string]: ComponentType<unknown>;
  };
  modalPageWrapperClassName?: string;
  modalPageOverlayClassName?: string;
  modalPageContentClassName?: string;
};

/**
 * This component relies on a value in the search parameters
 * that specifies the page to be opened as a modal.
 */
export const PageInModal = ({
  componentsMap,
  FALLBACK_PAGES,
  STATIC_PAGES_IN_MODAL = {},
  modalPageWrapperClassName = '',
  modalPageOverlayClassName = '',
  modalPageContentClassName = ''
}: PageInModalProps) => {
  const { [MODAL_QUERY_PARAMETER_NAME]: pagePath } = useURLParams();
  const { depositModal } = useGeneralRoutes();

  const contentRef = useRef<HTMLElement>(null);

  useFixScroll('PageInModal', contentRef, pagePath);

  if (!pagePath) {
    return null;
  }

  const normalizedPagePath = pagePath.replace(/\/$/, '');
  const isDepositModal = normalizedPagePath === depositModal;

  const ReactPageComponent = STATIC_PAGES_IN_MODAL[normalizedPagePath];

  const modalContent = ReactPageComponent ? (
    <Suspense fallback={<Loader />}>
      <ReactPageComponent />
    </Suspense>
  ) : (
    <PageInContainer
      key={pagePath}
      pagePath={pagePath}
      componentsMap={componentsMap}
      FALLBACK_PAGES={FALLBACK_PAGES}
    />
  );

  return (
    <ModalProvider>
      <Box
        id="page-in-modal-content"
        className={clsx(styles.modalWrapper, modalPageWrapperClassName)}
      >
        <Overlay classNames={{ wrapperClass: modalPageOverlayClassName }} />
        <Box
          className={clsx(
            styles.content,
            modalPageContentClassName,
            isDepositModal && styles.depositModalContent
          )}
          ref={contentRef}
        >
          {modalContent}
        </Box>
      </Box>
    </ModalProvider>
  );
};
