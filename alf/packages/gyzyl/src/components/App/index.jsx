import { COLOR_SCHEME_LIGHT } from '@namespace/helpers';
import { App as CoreApp, Page } from '@namespace/layout';
import { FALLBACK_PAGES, pageComponentsMap } from '../Page';
import { appProvidersMap } from './providersMap';
import FALLBACK_SITE_SETTINGS from './siteSettings.json';

import './css/index.css';

const App = ({ initialPageConfig, colorScheme }) => (
  <CoreApp
    FALLBACK_SITE_SETTINGS={FALLBACK_SITE_SETTINGS}
    providersMap={appProvidersMap}
    CSS_THEME="gyzyl_light"
    DEFAULT_COLOR_SCHEME={COLOR_SCHEME_LIGHT}
    colorScheme={colorScheme}
  >
    <Page
      componentsMap={pageComponentsMap}
      FALLBACK_PAGES={FALLBACK_PAGES}
      initialPageConfig={initialPageConfig}
    />
  </CoreApp>
);

export default App;
