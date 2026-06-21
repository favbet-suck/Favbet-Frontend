import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import { App as CoreApp, Page } from '@namespace/layout';
import { FALLBACK_PAGES, pageComponentsMap } from '../Page';
import { FALLBACK_SNIPPETS } from './HTMLSnippet/FALLBACK_SNIPPETS';
import { appProvidersMap } from './providersMap';
import FALLBACK_SITE_SETTINGS from './siteSettings.json';

import './css/index.css';
import styles from './index.module.css';

const App = ({ initialPageConfig, snippets }) => (
  <CoreApp
    FALLBACK_SITE_SETTINGS={FALLBACK_SITE_SETTINGS}
    FALLBACK_SNIPPETS={FALLBACK_SNIPPETS}
    providersMap={appProvidersMap}
    CSS_THEME="egypt"
    DEFAULT_COLOR_SCHEME={COLOR_SCHEME_DARK}
    snippets={snippets}
  >
    <Page
      componentsMap={pageComponentsMap}
      FALLBACK_PAGES={FALLBACK_PAGES}
      headerWrapperClassName={styles.headerWrapper}
      initialPageConfig={initialPageConfig}
      pageContainerClassName={styles.pageContainer}
      modalPageContentClassName={styles.modalPageContentClassName}
      modalPageOverlayClassName={styles.modalPageOverlayClassName}
    />
  </CoreApp>
);

export default App;
