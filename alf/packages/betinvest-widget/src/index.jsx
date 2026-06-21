import { BrowserRouter } from 'react-router';
import { COOKIES_KEYS, setCookie } from '@namespace/helpers';
import { loadApp, SiteSettingsProvider } from '@namespace/layout';
import { IS_ANONYMOUS_MODE } from '@namespace/widget';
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

if (IS_ANONYMOUS_MODE) {
  setCookie(COOKIES_KEYS.PHPSESSID, process.env.SESSION_ID);
}

loadApp(AppWrapper, partnerConfig);
