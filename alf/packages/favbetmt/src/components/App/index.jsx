import {
  COLOR_SCHEME_AUTO,
  COLOR_SCHEME_DARK,
  COLOR_SCHEME_LIGHT
} from '@namespace/helpers';
import { App as CoreApp, Page } from '@namespace/layout';
import { componentsConfig } from '../componentsConfig.js';
import { FALLBACK_PAGES, pageComponentsMap } from '../Page';
import { appProvidersMap } from './providersMap';
import FALLBACK_SITE_SETTINGS from './siteSettings.json';

// import TermsAndConditionsRedirect from '../TermsAndConditionsRedirect';
import './css/index.css';

const App = () => {
  // const currentRulesState = getCookie(LOCAL_STORAGE_KEYS.TERMS_AND_CONDITIONS);

  return (
    <CoreApp
      FALLBACK_SITE_SETTINGS={FALLBACK_SITE_SETTINGS}
      providersMap={appProvidersMap}
      CSS_THEME="favbet"
      AVAILABLE_COLOR_SCHEMES={[
        COLOR_SCHEME_DARK,
        COLOR_SCHEME_LIGHT,
        COLOR_SCHEME_AUTO
      ]}
      DEFAULT_COLOR_SCHEME={COLOR_SCHEME_LIGHT}
      componentsConfig={componentsConfig}
    >
      {/* {!currentRulesState && <TermsAndConditionsRedirect />} */}
      <Page componentsMap={pageComponentsMap} FALLBACK_PAGES={FALLBACK_PAGES} />
    </CoreApp>
  );
};

export default App;
