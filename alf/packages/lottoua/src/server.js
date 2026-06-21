import { server } from '@namespace/ssr';

const { FALLBACK_PAGES } = require('./components/Page/api');
const FALLBACK_SITE_SETTINGS = require('./components/App/siteSettings.json');

server({ FALLBACK_PAGES, FALLBACK_SITE_SETTINGS });
