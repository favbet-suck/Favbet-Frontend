import { BrowserRouter } from 'react-router';
import { loadApp, SiteSettingsProvider } from '@namespace/layout';
import App from './components/App';
import { FALLBACK_SNIPPETS } from './components/App/HTMLSnippet/FALLBACK_SNIPPETS';
import { elementsConfig } from './components/App/themeConfig';
import { componentsConfig } from './components/componentsConfig.js';
import { functionsConfig } from './configuration/functionsConfig';
import { hooksConfig } from './configuration/hooksConfig';
import CURRENCY_FORMATS from './constants/currencyFormats';
import DATE_FORMATS from './constants/dateFormats';
import { DEFAULT_USER_OPTIONS } from './constants/userOptions';
import icons from './libs/icons2/icons';
import images from './libs/icons2/images';

const AppWrapper = ({ initialPageConfig }) => (
  <BrowserRouter>
    <SiteSettingsProvider>
      <App initialPageConfig={initialPageConfig} />
    </SiteSettingsProvider>
  </BrowserRouter>
);

const partnerConfig = {
  DATE_FORMATS,
  CURRENCY_FORMATS,
  DEFAULT_USER_OPTIONS,
  elementsConfig,
  componentsConfig,
  colorScheme: window.colorScheme,
  imagesSet: images,
  iconsSet: icons,
  FALLBACK_SNIPPETS,
  functions: functionsConfig,
  hooksConfig
};

loadApp(AppWrapper, partnerConfig);
