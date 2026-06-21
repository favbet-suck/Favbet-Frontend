import { ComponentType, useContext } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import {
  COMPONENTS_TYPES,
  PageComponentsContext,
  PageContext,
  STATIC_COMPONENT_TYPES
} from '@namespace/cms';
import { useIsMounted } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { SeoSnippet } from '../../../../common/SeoSnippet';
import { SCROLLABLE_COLUMN } from '../../../../constants';
import { ColumnContent } from './ColumnContent';

import styles from '../index.module.css';

export type CustomFooterContentProps = {
  columns: string[][];
  columnClassName?: string;
  scrollableColumns?: boolean[];
};

type SeoTemplate = {
  canonicalTag: string[];
  metaDescription: string;
  pageTitle: string;
  pageUrl: string;
  robots: string;
  snippetId: string;
};

type PageContextType = {
  page: {
    layout: {
      type: string;
      columns: string[][];
      columnsWithIndependentScroll: boolean[];
    };
    seoTemplates: SeoTemplate[];
    components: Record<
      string,
      {
        type: string;
        [x: string]: unknown;
      }
    >;
    pageConfig: {
      backgroundColor: string;
      seoSnippetId: string;
    };
  };
  seoConfig: {
    canonicalTag: string[];
    metaDescription: string;
    pageTitle: string;
    snippetId: string;
  };
};

export const CustomFooterContent = ({
  columns,
  columnClassName,
  scrollableColumns
}: CustomFooterContentProps) => {
  const { [COMPONENTS_TYPES.FOOTER]: Footer } = useContext<
    Record<string, ComponentType<Record<string, unknown>>>
  >(PageComponentsContext);
  const { pathname } = useLocation();
  const { page, seoConfig } = useContext<PageContextType>(PageContext);
  const { snippetId: seoSnippetId } = seoConfig || {};
  const { layout, components = {}, seoTemplates = [], pageConfig } = page || {};
  const pageSeoTemplate = seoTemplates?.find(
    ({ pageUrl }) => `${pageUrl}/` === pathname
  );
  const { type = '', columnsWithIndependentScroll } = layout || {};
  const scrollColumns = scrollableColumns || columnsWithIndependentScroll;

  const isMounted = useIsMounted();

  const { backgroundColor, seoSnippetId: pageConfigSnippetId = null } =
    pageConfig || {};

  return (
    <>
      {columns.map((column, index: number) => {
        const snippetId =
          seoSnippetId || pageConfigSnippetId || pageSeoTemplate?.snippetId;
        const ifPageExist =
          Boolean(Object.keys(components).length) &&
          Boolean(Object.keys(page).length);
        const isScrollable = scrollColumns?.[index];
        const columnCls = clsx(
          columnClassName,
          isScrollable && `${styles.scrollableColumn} ${SCROLLABLE_COLUMN}`
        );
        const firstColumnComponent = components[column[0]]?.type;
        const isStaticLeftSideMenuOnly =
          index === 0 &&
          column.length === 1 &&
          (firstColumnComponent ===
            COMPONENTS_TYPES.CASINO_CATEGORIES_SIDEBAR ||
            firstColumnComponent === COMPONENTS_TYPES.NAVIGATION_MENU) &&
          STATIC_COMPONENT_TYPES.includes(firstColumnComponent);

        const key = isStaticLeftSideMenuOnly
          ? COMPONENTS_TYPES.NAVIGATION_MENU
          : `${type}-${index}`;

        return (
          <Box
            key={key}
            className={columnCls}
            direction="column"
            style={{ backgroundColor }}
          >
            <ColumnContent column={column} isScrollable={isScrollable} />
            {index === 1 && snippetId && ifPageExist && (
              <SeoSnippet snippetId={snippetId} />
            )}
            {isMounted && index === 1 && <Footer isCustomFooter={true} />}
          </Box>
        );
      })}
    </>
  );
};
