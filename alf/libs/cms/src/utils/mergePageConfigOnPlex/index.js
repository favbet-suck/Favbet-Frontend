import { isUndefined } from 'lodash-es';

const getFieldValue = (source, field, fallback = '') =>
  source?.[field] ?? fallback;

const getBooleanValue = (source, field, defaultValue) =>
  !isUndefined(source?.[field]) ? source[field] : defaultValue;

export const mergePageConfigOnPlex = (fallbackConfig, platform) => {
  if (!fallbackConfig) {
    return null;
  }

  const { general = {}, desktop = {}, mobile = {} } = fallbackConfig;
  const platformConfig = platform === 'mobile' ? mobile : desktop;
  const generalPageConfig = general.pageConfig || {};

  return {
    pageUrl: fallbackConfig.path,
    name: getFieldValue(generalPageConfig, 'pageName'),
    title: getFieldValue(generalPageConfig, 'pageTitle'),
    titleTranslation: getFieldValue(generalPageConfig, 'pageTitleTranslation'),
    snippetId: getFieldValue(generalPageConfig, 'snippetId'),
    robots: getFieldValue(generalPageConfig, 'robots'),
    metaDescription: getFieldValue(generalPageConfig, 'metaDescription'),
    userSegments: getFieldValue(generalPageConfig, 'userSegments', []),
    canonicalTag: getFieldValue(generalPageConfig, 'canonicalTag', []),
    backgroundImage: getFieldValue(generalPageConfig, 'backgroundImage'),
    backgroundColor: getFieldValue(generalPageConfig, 'backgroundColor'),
    layout: platformConfig.layout || {
      type: 'oneColumn',
      columns: [[]],
      columnsWithIndependentScroll: [],
      stickyComponents: []
    },
    components: platformConfig.components || {},
    headerColorScheme: getFieldValue(platformConfig, 'headerColorScheme'),
    headerVisible: getBooleanValue(generalPageConfig, 'isHeaderVisible', true),
    footerVisible: getBooleanValue(generalPageConfig, 'isFooterVisible', true),
    navMenuVisible: getBooleanValue(
      generalPageConfig,
      'isNavMenuVisible',
      true
    ),
    hasCreateWallet: getBooleanValue(
      generalPageConfig,
      'hasCreateWallet',
      false
    ),
    isFixedContentVisible: getBooleanValue(
      generalPageConfig,
      'isFixedContentVisible',
      false
    ),
    isDisplayFullNameOnPage: getBooleanValue(
      generalPageConfig,
      'isDisplayFullNameOnPage',
      false
    ),
    showDepositButtonIfCannotDeposit: getBooleanValue(
      generalPageConfig,
      'showDepositButtonIfCannotDeposit',
      false
    ),
    routes: getFieldValue(generalPageConfig, 'routes', []),
    seoTemplates: getFieldValue(generalPageConfig, 'seoTemplates', []),
    showOUGTaxInfo: getBooleanValue(generalPageConfig, 'showOUGTaxInfo', false),
    taxComponent: getFieldValue(generalPageConfig, 'taxComponent')
  };
};
