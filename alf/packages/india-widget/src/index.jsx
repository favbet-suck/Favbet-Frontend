import { BrowserRouter } from 'react-router';
import { loadApp, SiteSettingsProvider } from '@namespace/layout';
import App from './components/App';
import CURRENCY_FORMATS from './constants/currencyFormats';
import DATE_FORMATS from './constants/dateFormats';

const AppWrapper = ({ initialPageConfig }) => (
  <BrowserRouter>
    <SiteSettingsProvider>
      <App initialPageConfig={initialPageConfig} />
    </SiteSettingsProvider>
  </BrowserRouter>
);

const partnerConfig = {
  DATE_FORMATS,
  CURRENCY_FORMATS
};

loadApp(AppWrapper, partnerConfig);
