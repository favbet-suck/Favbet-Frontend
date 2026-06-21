import { useMemo } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { loadApp, SiteSettingsProvider } from '@namespace/layout';
import App from './components/App';
import { FALLBACK_SNIPPETS } from './components/App/HTMLSnippet/FALLBACK_SNIPPETS';
import { elementsConfig } from './components/App/themeConfig';
import { componentsConfig } from './components/componentsConfig';
import CURRENCY_FORMATS from './constants/currencyFormats';
import DATE_FORMATS from './constants/dateFormats';

const AppWrapper = ({ initialPageConfig }) => {
  const router = useMemo(
    () =>
      createBrowserRouter([
        {
          path: '*',
          element: <App initialPageConfig={initialPageConfig} />
        }
      ]),
    [initialPageConfig]
  );

  return (
    <SiteSettingsProvider>
      <RouterProvider router={router} />
    </SiteSettingsProvider>
  );
};

const partnerConfig = {
  DATE_FORMATS,
  CURRENCY_FORMATS,
  FALLBACK_SNIPPETS,
  componentsConfig,
  elementsConfig
};

loadApp(AppWrapper, partnerConfig);
