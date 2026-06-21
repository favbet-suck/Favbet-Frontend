import { BrowserRouter } from 'react-router';
import { loadApp, SiteSettingsProvider } from '@namespace/layout';
import App from './components/App';
import { FALLBACK_SNIPPETS } from './components/App/HTMLSnippet/FALLBACK_SNIPPETS';
import { elementsConfig } from './components/App/themeConfig';
import { componentsConfig } from './components/componentsConfig';
import CURRENCY_FORMATS from './constants/currencyFormats';
import DATE_FORMATS from './constants/dateFormats';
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
  FALLBACK_SNIPPETS,
  componentsConfig,
  iconsSet: icons,
  imagesSet: images,
  elementsConfig
};

loadApp(AppWrapper, partnerConfig);
