import { useContext, useEffect } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { PageContext } from '@namespace/cms';
import { useSetBodyClass } from '@namespace/helpers';
import appInIframe from '@namespace/helpers/src/utils/appInIframe';
import { useGetThemeConfig } from '@namespace/themes';
import { IS_WIDGET } from '@namespace/widget';
import { layoutMap } from './layoutMap';

import styles from './index.module.css';

export const Layout = () => {
  const { page } = useContext<{
    page: {
      layout: {
        type: string;
        columns: string[][];
      };
    };
  }>(PageContext);
  const { layout } = page;
  const { type = '' } = layout || {};

  const LayoutComponent = layoutMap[type] || null;
  const inIframe: boolean = appInIframe() && Boolean(IS_WIDGET);
  const { setBodyClass } = useSetBodyClass();
  const { themeClassName = '' } = useGetThemeConfig('Layout');

  useEffect(() => {
    if (inIframe) {
      setBodyClass(styles.isWidgetBodyClass);
    }
  }, []);

  return (
    LayoutComponent && (
      <Box
        flex="1 1 auto"
        className={clsx(
          styles.container,
          inIframe && styles.isWidget,
          styles[type],
          type,
          type === 'oneColumn' && 'Layout_oneColumn--QAF', // @TODO: remove this when we have a better solution for marketing promotion page full width cases
          themeClassName
        )}
        data-role={type}
      >
        <LayoutComponent />
      </Box>
    )
  );
};
