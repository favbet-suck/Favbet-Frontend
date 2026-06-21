import {
  CreateInitParamsOptions,
  InitParams,
  InjectCustomWidgetStyleOptions,
  InjectWidgetScriptOptions,
  KwizInjectorOptions
} from './types';

export const createInitParams = ({
  language,
  title,
  subtitle,
  additionalParams,
  botId,
  v2Value,
  colors,
  titleImageUrl,
  botAvatarImageUrl,
  recognizeUserMeta = false,
  displayMode,
  hidePoweredBy
}: CreateInitParamsOptions): InitParams => ({
  language_code: language,
  bot_id: botId,
  params_from_site: { ...additionalParams },
  title,
  subtitle,
  colors,
  titleImageUrl,
  botAvatarImageUrl,
  open_on_msg: false,
  btn_restart_enabled: false,
  recognize_user_meta: recognizeUserMeta,
  v2_value: v2Value,
  displayMode,
  hide_powered_by: hidePoweredBy
});

export const injectCustomWidgetStyle = ({
  alwaysLTR = false,
  isRoundedTitleImage = true
}: InjectCustomWidgetStyleOptions) => {
  if (document.querySelector('[data-name="js-kwizbot-custom-style"]')) {
    return;
  }

  const css = `
   ${
     alwaysLTR
       ? `#kwizbot_widget, #kwizbot_widget * {
      direction: ltr !important;
      text-align: left !important;
    }`
       : ''
   }

    #kwizbot_widget.showAfterCssLoaded {
      display: none!important;
    }

    #kwizbot_widget.showAfterCssLoaded.show {
      display: block!important;
    }
    
    #kwizbot_widget .icon-file-message > img {
      height: 50px!important;
    }
    
    ${
      isRoundedTitleImage
        ? `#kwizbot_widget .sc-header-title-image {
      border-radius: 0;
    }`
        : ''
    }

    #kwizbot_widget .sc-launcher {
      display: none!important;
    }
  `;
  const head = document.head || document.getElementsByTagName('head')[0];
  const style = document.createElement('style');
  style.dataset.name = 'js-kwizbot-custom-style';

  head.appendChild(style);
  style.appendChild(document.createTextNode(css));
};

export const injectWidgetElement = (isNativeApp = false) => {
  if (document.getElementById('kwizbot_widget')) {
    return;
  }
  const widgetElement = document.createElement('div');

  widgetElement.setAttribute('id', 'kwizbot_widget');

  if (isNativeApp) {
    const nativeAppContainer = document.getElementById('kwizbot-native-app');
    nativeAppContainer?.append(widgetElement);

    return;
  }

  document.body.append(widgetElement);
};

const hasWindowProperty = (key: PropertyKey): key is keyof Window =>
  key in window;

function waitUntil(name: string, fn: () => void, times = 10): void {
  const time = 1000;
  if (!times) {
    // eslint-disable-next-line no-console
    console.error('kwizbot not loaded');
  }
  setTimeout(() => {
    if (!hasWindowProperty(name)) {
      waitUntil(name, fn, times - 1);
      return;
    }

    fn();
  }, time);
}

const injectWidgetScript = ({
  language = 'uk',
  title,
  subtitle,
  onReady,
  user = {},
  script = '',
  botId,
  v2Value,
  colors,
  titleImageUrl,
  botAvatarImageUrl,
  recognizeUserMeta,
  isNativeApp,
  allowedVipClientGroups = [],
  hidePoweredBy
}: InjectWidgetScriptOptions) => {
  const {
    id: userId = '',
    firstName,
    lastName,
    email,
    phoneNumber,
    isVipUser,
    vipStatus = [],
    accountStatuses = {}
  } = user;

  const { isExVip } = accountStatuses;

  const vipStatusExtended = [...vipStatus];

  if (!script) {
    return;
  }

  if (isExVip) {
    vipStatusExtended.push('exVip');
  }

  const vipClientGroup = vipStatusExtended.filter((status) =>
    allowedVipClientGroups.includes(status)
  );

  const displayMode = isNativeApp ? 'frame' : undefined;

  const additionalParams = userId
    ? {
        casino_id: userId,
        first_name: firstName,
        last_name: lastName,
        email,
        phone_number: phoneNumber,
        isVIP: isVipUser,
        VIP_client_group: vipClientGroup.length ? vipClientGroup : undefined
      }
    : {};

  const initParams = createInitParams({
    language,
    title,
    subtitle,
    additionalParams,
    botId,
    v2Value,
    colors,
    titleImageUrl,
    botAvatarImageUrl,
    recognizeUserMeta,
    displayMode,
    hidePoweredBy
  });

  if (document.querySelector('[data-name="js-kwizbot-widget-script"]')) {
    // translations loaded twice
    waitUntil('kw_event', () => {
      window?.kw_event?.('command', { title, subtitle });
    });
    return;
  }

  if (onReady) {
    waitUntil('kw_event', onReady);
  }

  const scriptElement = document.createElement('script');

  scriptElement.defer = true;

  scriptElement.innerHTML = `
    (function (k, w, i, z, b, o, t) {k['KwizbotWidget'] = b; k[b] = k[b] || function () { w.head.insertAdjacentHTML('beforeend', '<style type="text/css">.showAfterCssLoaded{display: none;}</style>'); (k[b].q = k[b].q || []).push(arguments) }, k[b].l = 1 * new Date(); o = w.createElement(i), t = w.getElementsByTagName(i)[0]; o.async = 1; o.src = z; t.parentNode.insertBefore(o, t) })(window, document, 'script', '${script}', 'kw');
    kw('init', ${JSON.stringify(initParams)})
  `;

  scriptElement.dataset.name = 'js-kwizbot-widget-script';

  document.body.append(scriptElement);
};

export const kwizInjector = async ({
  language,
  title,
  subtitle = '',
  user,
  script,
  botId,
  v2Value,
  colors,
  alwaysLTR,
  isRoundedTitleImage,
  titleImageUrl,
  botAvatarImageUrl,
  recognizeUserMeta,
  isNativeApp,
  allowedVipClientGroups,
  hidePoweredBy
}: KwizInjectorOptions = {}): Promise<void> =>
  new Promise((res) => {
    injectCustomWidgetStyle({ alwaysLTR, isRoundedTitleImage });
    injectWidgetElement(isNativeApp);
    injectWidgetScript({
      language,
      title,
      subtitle,
      user,
      onReady: res,
      script,
      botId,
      v2Value,
      colors,
      titleImageUrl,
      botAvatarImageUrl,
      recognizeUserMeta,
      isNativeApp,
      allowedVipClientGroups,
      hidePoweredBy
    });
  });
