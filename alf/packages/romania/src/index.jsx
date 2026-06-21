import { useMemo } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { loadApp, SiteSettingsProvider } from '@namespace/layout';
import App from './components/App';
import { FALLBACK_SNIPPETS } from './components/App/HTMLSnippet/FALLBACK_SNIPPETS';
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
  FALLBACK_SNIPPETS
};

loadApp(AppWrapper, partnerConfig);
