import { BrowserRouter } from 'react-router';
import { loadApp, SiteSettingsProvider } from '@namespace/layout';
import App from './components/App';
import { FALLBACK_SNIPPETS } from './components/App/HTMLSnippet/FALLBACK_SNIPPETS';
import { elementsConfig } from './components/App/themeConfig';
import { componentsConfig } from './components/componentsConfig.js';
import CURRENCY_FORMATS from './constants/currencyFormats';
import DATE_FORMATS from './constants/dateFormats';
import { hooksConfig } from './hooks/hooksConfig.js';
import icons from './libs/icons2/icons';
import images from './libs/icons2/images';

const AppWrapper = ({ initialPageConfig }) => (
  <BrowserRouter>
    <SiteSettingsProvider>
      <App
        colorScheme={window.colorScheme}
        initialPageConfig={initialPageConfig}
        userBtag={window.userBtag}
      />
    </SiteSettingsProvider>
  </BrowserRouter>
);

const partnerConfig = {
  DATE_FORMATS,
  CURRENCY_FORMATS,
  elementsConfig,
  componentsConfig,
  hooksConfig,
  colorScheme: window.colorScheme,
  imagesSet: images,
  iconsSet: icons,
  FALLBACK_SNIPPETS
};

loadApp(AppWrapper, partnerConfig);
