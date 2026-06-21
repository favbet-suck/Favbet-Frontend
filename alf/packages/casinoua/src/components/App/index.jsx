import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import { App as CoreApp, Page } from '@namespace/layout';
import { FALLBACK_PAGES, pageComponentsMap } from '../Page';
import { appProvidersMap } from './providersMap';
import FALLBACK_SITE_SETTINGS from './siteSettings.json';

import './css/index.css';
import styles from './index.module.css';

const App = ({ initialPageConfig }) => (
  <CoreApp
    FALLBACK_SITE_SETTINGS={FALLBACK_SITE_SETTINGS}
    providersMap={appProvidersMap}
    CSS_THEME="casinoua"
    DEFAULT_COLOR_SCHEME={COLOR_SCHEME_DARK}
    AVAILABLE_COLOR_SCHEMES={[COLOR_SCHEME_DARK]}
  >
    <Page
      componentsMap={pageComponentsMap}
      FALLBACK_PAGES={FALLBACK_PAGES}
      headerWrapperClassName={styles.headerWrapper}
      initialPageConfig={initialPageConfig}
    />
  </CoreApp>
);

export default App;
