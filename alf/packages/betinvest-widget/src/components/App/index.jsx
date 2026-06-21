import { App as CoreApp, Page } from '@namespace/layout';
import { FALLBACK_PAGES, pageComponentsMap } from '../Page';
import { appProvidersMap } from './providersMap';
import FALLBACK_SITE_SETTINGS from './siteSettings.json';

import './css/index.css';

const App = () => (
  <CoreApp
    FALLBACK_SITE_SETTINGS={FALLBACK_SITE_SETTINGS}
    providersMap={appProvidersMap}
    CSS_THEME="betinvest_light"
  >
    <Page componentsMap={pageComponentsMap} FALLBACK_PAGES={FALLBACK_PAGES} />
  </CoreApp>
);

export default App;
