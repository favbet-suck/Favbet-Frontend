import {
  COLOR_SCHEME_LIGHT,
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS
} from '@namespace/helpers';
import { App as CoreApp, Page } from '@namespace/layout';
import { FALLBACK_PAGES, pageComponentsMap } from '../Page';
import { appProvidersMap } from './providersMap';
import FALLBACK_SITE_SETTINGS from './siteSettings.json';

import './css/index.css';

const urlParams = new URLSearchParams(window.location.search);
const appTheme =
  JSON.parse(urlParams.get('widget'))?.theme || 'india_widget_light_violet';

const theme = getLocalStorageValue(
  LOCAL_STORAGE_KEYS.THEME_FOR_TESTING,
  appTheme
);

const App = () => (
  <CoreApp
    FALLBACK_SITE_SETTINGS={FALLBACK_SITE_SETTINGS}
    providersMap={appProvidersMap}
    CSS_THEME={theme}
    DEFAULT_COLOR_SCHEME={COLOR_SCHEME_LIGHT}
  >
    <Page componentsMap={pageComponentsMap} FALLBACK_PAGES={FALLBACK_PAGES} />
  </CoreApp>
);

export default App;
