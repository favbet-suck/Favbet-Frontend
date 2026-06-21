import { App as CoreApp, Page } from '@namespace/layout';
import { FALLBACK_PAGES, pageComponentsMap } from '../Page';
import { FALLBACK_SNIPPETS } from './HTMLSnippet/FALLBACK_SNIPPETS';
import { appProvidersMap } from './providersMap';
import FALLBACK_SITE_SETTINGS from './siteSettings.json';

import './css/index.css';

const App = ({ initialPageConfig, colorScheme }) => (
  <CoreApp
    FALLBACK_SITE_SETTINGS={FALLBACK_SITE_SETTINGS}
    FALLBACK_SNIPPETS={FALLBACK_SNIPPETS}
    providersMap={appProvidersMap}
    CSS_THEME="betinvest_light"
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
