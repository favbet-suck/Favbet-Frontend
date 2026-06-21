import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import { App as CoreApp, Page } from '@namespace/layout';
import { isDevEnvironment } from '../../utils/isDevEnvironment';
import { FALLBACK_PAGES, pageComponentsMap } from '../Page';
import { STATIC_PAGES_IN_MODAL } from '../Page/staticPageInModals';
import { appProvidersMap } from './providersMap';
import FALLBACK_SITE_SETTINGS from './siteSettings.json';

import './css/index.css';
import styles from './index.module.css';

const App = ({ initialPageConfig, snippets }) => (
  <CoreApp
    FALLBACK_SITE_SETTINGS={FALLBACK_SITE_SETTINGS}
    providersMap={appProvidersMap}
    CSS_THEME="crypto_casino"
    DEFAULT_COLOR_SCHEME={COLOR_SCHEME_DARK}
    AVAILABLE_COLOR_SCHEMES={[COLOR_SCHEME_DARK]}
    snippets={snippets}
    isDevEnvironment={isDevEnvironment()}
  >
    <Page
      componentsMap={pageComponentsMap}
      FALLBACK_PAGES={FALLBACK_PAGES}
      STATIC_PAGES_IN_MODAL={STATIC_PAGES_IN_MODAL}
      headerWrapperClassName={styles.headerWrapper}
      seoSnippetClassName={styles.seoSnippetClassName}
      initialPageConfig={initialPageConfig}
      pageWrapperClassName={styles.pageWrapperClassName}
      modalPageWrapperClassName={styles.modalPageWrapperClassName}
      modalPageContentClassName={styles.modalPageContentClassName}
      modalPageOverlayClassName={styles.modalPageOverlayClassName}
    />
  </CoreApp>
);

export default App;
