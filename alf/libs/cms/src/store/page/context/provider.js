import { useContext, useState } from 'react';
import { useDeviceStore } from '@namespace/device';
import { IS_SERVER_RENDER } from '@namespace/helpers';
import useLocation from '@namespace/i18n/src/hooks/useLocation';
import { getActualPageConfig } from '../../../utils/getActualPageConfig';
import { SiteSettingsContext } from '../../siteSettings/context';
import { PageContext } from './index';

const getInitialPageState = ({
  initialPageConfig,
  pageType,
  pathname,
  pathsAliases
}) => {
  const initPageConfig = initialPageConfig || {};

  const pageConfig = IS_SERVER_RENDER
    ? initPageConfig
    : getActualPageConfig({
        initialPageConfig: initPageConfig,
        pageType,
        pathname: pathsAliases[pathname] || pathname
      });

  return {
    page: pageConfig || initialPageConfig || null,
    seoConfig: {}
  };
};

export const PageProvider = ({ children, initialPageConfig, pagePath }) => {
  const { pageType } = useDeviceStore();
  const { pathname } = useLocation();
  const [settings] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = settings || {};
  const { pathsAliases = {} } = otherSettings;
  const path = pagePath || pathname;
  const [state, setState] = useState(() =>
    getInitialPageState({
      initialPageConfig,
      pageType,
      pathname: path,
      pathsAliases
    })
  );

  return (
    <PageContext.Provider value={{ ...state, setState }}>
      {children}
    </PageContext.Provider>
  );
};
