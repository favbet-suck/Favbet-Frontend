import { BrowserRouter } from 'react-router';
import { loadApp, SiteSettingsProvider } from '@namespace/layout';
import App from './components/App';
import { FALLBACK_SNIPPETS } from './components/App/HTMLSnippet/FALLBACK_SNIPPETS';
import CURRENCY_FORMATS from './constants/currencyFormats';
import DATE_FORMATS from './constants/dateFormats';

const AppWrapper = ({ initialPageConfig }) => (
  <BrowserRouter>
    <SiteSettingsProvider>
      <App
        colorScheme={window.colorScheme}
        initialPageConfig={initialPageConfig}
      />
    </SiteSettingsProvider>
  </BrowserRouter>
);

const partnerConfig = {
  DATE_FORMATS,
  CURRENCY_FORMATS,
  FALLBACK_SNIPPETS
};

loadApp(AppWrapper, partnerConfig);
