import {
  COLOR_SCHEME_AUTO,
  COLOR_SCHEME_DARK,
  COLOR_SCHEME_LIGHT
} from '@namespace/helpers';
import { App as CoreApp, Page } from '@namespace/layout';
import CURRENCY_FORMATS from '../../constants/currencyFormats';
import DATE_FORMATS from '../../constants/dateFormats';
import { FALLBACK_PAGES, pageComponentsMap } from '../Page';
import { appProvidersMap } from './providersMap';
import FALLBACK_SITE_SETTINGS from './siteSettings.json';

import './css/index.css';

const App = () => (
  <CoreApp
    FALLBACK_SITE_SETTINGS={FALLBACK_SITE_SETTINGS}
    providersMap={appProvidersMap}
    DATE_FORMATS={DATE_FORMATS}
    CURRENCY_FORMATS={CURRENCY_FORMATS}
    CSS_THEME="favbet"
    DEFAULT_COLOR_SCHEME={COLOR_SCHEME_DARK}
    AVAILABLE_COLOR_SCHEMES={[
      COLOR_SCHEME_DARK,
      COLOR_SCHEME_LIGHT,
      COLOR_SCHEME_AUTO
    ]}
  >
    <Page componentsMap={pageComponentsMap} FALLBACK_PAGES={FALLBACK_PAGES} />
  </CoreApp>
);

export default App;
