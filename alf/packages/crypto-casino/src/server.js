import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import { server } from '@namespace/ssr';
import App from './components/App';
import CURRENCY_FORMATS from './constants/currencyFormats';
import DATE_FORMATS from './constants/dateFormats';

const { FALLBACK_PAGES } = require('./components/Page/api');
const FALLBACK_SITE_SETTINGS = require('./components/App/siteSettings.json');
const FALLBACK_SNIPPETS = require('./components/App/HTMLSnippet/FALLBACK_SNIPPETS');

server({
  FALLBACK_PAGES,
  FALLBACK_SITE_SETTINGS,
  App,
  CSS_THEME: 'crypto_casino',
  DATE_FORMATS,
  CURRENCY_FORMATS,
  DEFAULT_COLOR_SCHEME: COLOR_SCHEME_DARK,
  FALLBACK_SNIPPETS: FALLBACK_SNIPPETS.FALLBACK_SNIPPETS,
  AVAILABLE_COLOR_SCHEMES: [COLOR_SCHEME_DARK]
});
