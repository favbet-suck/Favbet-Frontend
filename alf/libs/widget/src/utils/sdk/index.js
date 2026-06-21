/* eslint-disable no-var, vars-on-top */
(function () {
  window.BI_WIDGET = { config: {} };

  var SDK_STYLES = {};
  var BI_WIDGET_ID = 'bi_widget';
  var BI_WIDGET_BETS_HISTORY_ID = 'bi_widget_bets_history';
  var BI_WIDGET_SSID = 'BI_WIDGET_SSID';
  var BI_WIDGET_TOKEN = 'BI_WIDGET_TOKEN';
  var BI_WIDGET_BETSLIP_COUNT_ID = 'bi_widget_betslip_count';
  var BI_WIDGET_BETSLIP_INFO_TEXT_ID = 'bi_widget_betslip_info_text';
  var BI_WIDGET_BETSLIP_INFO = 'bi_widget_betslip_info';
  var WIDGET_INNER_HEIGHT =
    document.documentElement.clientHeight || window.innerHeight;
  var prevVisualViewport = null;
  var betslipInfoContainerVisibility = false;
  var betslipInfoVisible = false;
  var betsCount = 0;
  var beforeOpeningBurgerMenuBetslipVisible = false;

  var WIDGET_PATH = 'WIDGET_PATH';

  var getPathAndQueryParams = function (path, widgetQueryParams) {
    var newPath = window.location.pathname.replace(path, '');
    var queryParams = '';
    if (window.location.search) {
      queryParams = `${window.location.search}&widget=${JSON.stringify(
        widgetQueryParams
      )}`;
    } else {
      queryParams = `?widget=${JSON.stringify(widgetQueryParams)}`;
    }
    return `${newPath || '/'}${queryParams}`;
  };

  var getFixedOffset = function (scrollFixedOffsets) {
    if (scrollFixedOffsets && scrollFixedOffsets.length > 0) {
      var scrollFixedOffset = scrollFixedOffsets.find(
        ({ from, to }) => window.innerWidth >= from && window.innerWidth <= to
      );
      if (scrollFixedOffset) {
        return scrollFixedOffset.offset;
      }
      return 0;
    }

    return 0;
  };

  var getBiWidgetPosition = function (config) {
    var fixedOffsetTop = getFixedOffset(config.scrollFixedOffsets);
    var fixedOffsetBottom = getFixedOffset(config.bottomFixedOffsets);
    var element = document.getElementById(BI_WIDGET_ID);
    var distanceFromBottom =
      element?.getBoundingClientRect()?.bottom - fixedOffsetBottom;
    var distanceFromTop =
      element?.getBoundingClientRect()?.top - fixedOffsetTop;
    return {
      element,
      distanceFromBottom,
      distanceFromTop
    };
  };

  var getVisualViewport = function (config) {
    return (
      (window.visualViewport.height ||
        window.innerHeight ||
        document.documentElement.clientHeight) -
      getFixedOffset(config.scrollFixedOffsets) -
      getFixedOffset(config.bottomFixedOffsets)
    );
  };

  var scrollToTop = function (position) {
    document.body.scrollTop = position;
    document.documentElement.scrollTop = position;
  };

  var scrollToFrameTop = function (config) {
    var { distanceFromTop } = getBiWidgetPosition(config);
    scrollToTop(
      distanceFromTop +
        (window.scrollY || document.documentElement.scrollTop) || 0
    );
  };

  var sendBetslipWidgetConfig = function (config) {
    var { distanceFromTop } = getBiWidgetPosition(config);
    if (distanceFromTop > 0) {
      scrollToFrameTop(config);
      distanceFromTop = 0;
    }
    var visualViewport = getVisualViewport(config);
    window.BI_WIDGET.sendMessageToIframe('BETSLIP_WIDGET_CONFIG', {
      distanceToBottomInIframe: visualViewport - distanceFromTop,
      betslipMaxHeight: visualViewport
    });
    prevVisualViewport = visualViewport;
  };

  var localStorageGetItem = function (key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.log(e, 'localStorage error');
    }
    return null;
  };

  var localStorageRemoveItem = function (key) {
    try {
      return localStorage.removeItem(key);
    } catch (e) {
      console.log(e, 'localStorage error');
    }
    return null;
  };

  var localStorageSetItem = function (key, value) {
    try {
      return localStorage.setItem(key, value);
    } catch (e) {
      console.log(e, 'localStorage error');
    }
    return null;
  };

  var disableScroll = function () {
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
  };

  var enableScroll = function () {
    document.body.style.overflow = '';
    document.body.style.touchAction = '';
  };

  var setBetslipInfoContainerVisibility = function (value) {
    if (betslipInfoVisible) {
      betslipInfoContainerVisibility = value;
      var betslipContainer = document.getElementById(BI_WIDGET_BETSLIP_INFO);
      value
        ? betslipContainer?.classList.remove('bi_widget_betslip_container_hide')
        : betslipContainer?.classList.add('bi_widget_betslip_container_hide');
    }
  };

  function scrollToBottom(config) {
    var { distanceFromBottom } = getBiWidgetPosition(config);
    var visualViewport = getVisualViewport(config);
    if (distanceFromBottom - visualViewport < 0) {
      var top = distanceFromBottom - visualViewport;
      var scrollTop =
        top + (window.scrollY || document.documentElement.scrollTop) || 0;
      document.body.scrollTop = scrollTop;
      document.documentElement.scrollTop = scrollTop;
    }
  }

  var onScroll = function (config) {
    var { distanceFromTop } = getBiWidgetPosition(config);
    if (distanceFromTop >= 300 && betslipInfoContainerVisibility) {
      setBetslipInfoContainerVisibility(false);
    } else if (distanceFromTop <= 300 && !betslipInfoContainerVisibility) {
      setBetslipInfoContainerVisibility(true);
    }
  };

  var onSessionExpired = (iframe) => {
    var localStorageSsid = localStorageGetItem(BI_WIDGET_SSID);
    const ifrmSrc = iframe.src;
    const ssidIndexInSrc = ifrmSrc.indexOf('ssid');
    if (ssidIndexInSrc > 0) {
      const oldSsid = ifrmSrc.slice(ssidIndexInSrc + 11).replace('%22}', '');
      iframe.setAttribute('src', iframe.src.replace(oldSsid, localStorageSsid));
    }
  };

  var createBetslipInfoBox = function ({ config, onScrollFunction }) {
    var betslip = document.getElementById(BI_WIDGET_BETSLIP_INFO);

    if (betslip) {
      return;
    }

    var { element, bottomFixedOffsets } = config;
    var fixedOffset = getFixedOffset(bottomFixedOffsets);
    var betslipContainer = document.createElement('div');
    betslipContainer.setAttribute('id', BI_WIDGET_BETSLIP_INFO);

    betslipContainer.classList.add('bi_widget_betslip_container');
    betslipContainer.classList.add('bi_widget_betslip_container_hide');
    betslipContainer.style.background = SDK_STYLES.betslip_bg_color_3;
    betslipContainer.innerHTML = `
      <style>
      .bi_widget_betslip_container {
        width: 100vw;
        height: 45px;
        box-shadow: 0px -1px 2px rgba(0, 0, 0, 0.15);
        position: fixed;
        bottom: ${fixedOffset}px;
        z-index: 10000;
      }
      .bi_widget_betslip_container_hide {
        display: none;
      }
      .bi_widget_betslip_info {
        height: 100%;
        cursor: pointer;
        padding: 0 16px;
        width: calc(100% - 100px);
        display: flex;
        align-items: center;
      }
      .bi_widget_betslip_info_text {
        font-size: 14px;
        line-height: normal;
        text-transform: uppercase;
      }
      .bi_widget_betslip_count {
        font-size: 12px;
        padding: 2px 8px;
        display: inline-block;
        margin-inline-start: 8px;
        border-radius: 4px;
      }
      @media (min-width: 768px) {
        .bi_widget_betslip_container {
          max-width: 400px;
          right: 0;
        }
      }
      </style>
      <div class="bi_widget_betslip_info">
        <div class="bi_widget_betslip_info_text" id="bi_widget_betslip_info_text">
          BET SLIP
        </div>
        <div class="bi_widget_betslip_count" id="bi_widget_betslip_count">
          1
        </div>
      </div>
    `;
    betslipContainer.onclick = function () {
      window.removeEventListener('scroll', onScrollFunction);
      scrollToBottom(config);
      sendBetslipWidgetConfig(config);
      window.BI_WIDGET.sendMessageToIframe('CLICK_ON_BETSLIP_INFO_BOX', '');
      setBetslipInfoContainerVisibility(false);
    };
    element.appendChild(betslipContainer);
    var setBetslipStyles = function () {
      var elInfoText = document.getElementById(BI_WIDGET_BETSLIP_INFO_TEXT_ID);
      elInfoText.style.color = SDK_STYLES.betslip_txt_color_1;

      var elCount = document.getElementById(BI_WIDGET_BETSLIP_COUNT_ID);
      elCount.style.color = SDK_STYLES.betslip_txt_color_3;
      elCount.style.background = SDK_STYLES.betslip_accent_color_1;
    };
    setBetslipStyles();
  };

  function createStakePopup({
    stake = '',
    translationsForStakePopup,
    updateBetslipWidgetConfig
  }) {
    // Check if styles are already added to the document
    if (!document.getElementById('stake_popup_styles')) {
      const style = document.createElement('style');
      style.setAttribute('id', 'stake_popup_styles');
      style.innerHTML = `
      * {
        box-sizing: border-box;
      }
      .stake_popup_overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.5);
        z-index: 10000;
      }
      .stake_popup_container {
        box-sizing: border-box;
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 300px;
        background: #1A1538;
        padding: 32px 16px;
        border-radius: 16px;
        z-index: 10001;
        border: 1px solid #5C5979;
      }
      .stake_popup_container h2 {
        margin: 0;
        font-size: 18px;
        color: #ffffff;
        text-align: center;
      }
      .stake_input_container {
        margin: 24px 0;
        display: flex;
        flex-direction: column;
      }
      .stake_input_label {
        color: #DEDBDB;
        margin-bottom: 4px;
        font-size: 14px;
      }
      .stake_input {
        padding: 12px 8px;
        font-size: 14px;
        border-radius: 2px;
        border: 1px solid #3B3659;
        background-color: #2B2649;
        color: #FFF;
        height: 40px;
      }
      .stake_input::placeholder,
      .stake_input::-ms-input-placeholder {
        color: #79758D;
      }
      .stake_input:focus-visible {
        outline: unset;
      }
      .stake_input:focus {
        border-bottom: 2px solid #E8E8E8;
      }
      .stake_popup_buttons {
        display: flex;
        justify-content: center;
        gap: 24px;
      }
      .stake_button_cancel, .stake_button_confirm {
        text-transform: uppercase;
        padding: 10px 16px;
        font-size: 14px;
        font-weight: 700;
        border-radius: 2px;
        cursor: pointer;
      }
      .stake_button_cancel {
        border: 1px solid #FCC054;
        background-color: transparent;
        color: #FCC054;
      }
      .stake_button_confirm {
        border: none;
        background-color: #FCC054;
        color: #4E0154;
      }
      .close_button_wrapper {
        display: flex;
        position: absolute;
        padding: 8px;
        margin: 8px;
        right: 0;
        top: 0;
      }`;
      document.head.appendChild(style);
    }

    // Check if the popup already exists to avoid duplication
    if (document.getElementById('stake_popup_overlay')) {
      return;
    }

    // Create overlay element
    const overlay = document.createElement('div');
    overlay.setAttribute('id', 'stake_popup_overlay');
    overlay.classList.add('stake_popup_overlay');

    // Create popup container
    const popupContainer = document.createElement('div');
    popupContainer.setAttribute('id', 'stake_popup');
    popupContainer.classList.add('stake_popup_container');

    // Set the inner HTML of the popup container
    const {
      title = '',
      inputLabel = '',
      cancelButtonText = '',
      confirmButtonText = ''
    } = translationsForStakePopup || {};
    popupContainer.innerHTML = `
    <div id="close_button" class="close_button_wrapper">
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M10.4964 2.51071C10.7745 2.2326 10.7745 1.78169 10.4964 1.50357C10.2183 1.22546 9.7674 1.22546 9.48929 1.50357L6 4.99286L2.51071 1.50357C2.2326 1.22546 1.78169 1.22546 1.50357 1.50357C1.22546 1.78169 1.22546 2.2326 1.50357 2.51071L4.99286 6L1.50357 9.48929C1.22546 9.7674 1.22546 10.2183 1.50357 10.4964C1.78169 10.7745 2.2326 10.7745 2.51071 10.4964L6 7.00714L9.48929 10.4964C9.7674 10.7745 10.2183 10.7745 10.4964 10.4964C10.7745 10.2183 10.7745 9.7674 10.4964 9.48929L7.00714 6L10.4964 2.51071Z" fill="#CCCCCC"/>
      </svg>
    </div>
    <h2>${title}</h2>
    <div class="stake_input_container">
      <label class="stake_input_label">${inputLabel}</label>
      <input class="stake_input" type="text" id="stake_input" value="${stake}" placeholder="0" autofocus />
    </div>
    <div class="stake_popup_buttons">
      <button id="stake_cancel_btn" class="stake_button_cancel">${cancelButtonText}</button>
      <button id="stake_confirm_btn" class="stake_button_confirm">${confirmButtonText}</button>
    </div>
  `;

    // Append overlay and popup to the body
    document.body.appendChild(overlay);
    document.body.appendChild(popupContainer);

    // Set focus on the input to open the keyboard
    const stakeInput = document.getElementById('stake_input');
    stakeInput.focus();
    stakeInput.setSelectionRange(
      stakeInput.value.length,
      stakeInput.value.length
    );

    // Restrict input to numbers and allow one dot (replace comma with dot if entered)
    stakeInput.addEventListener('input', () => {
      stakeInput.value = stakeInput.value
        .replace(/,/g, '.') // Replace comma with dot
        .replace(/[^0-9.]/g, '') // Remove non-digit characters except dot
        .replace(/(\..*?)\..*/g, '$1') // Allow only one dot
        .replace(/(\.\d{2})\d+/, '$1'); // Trim to two digits after the dot

      // Allow only one dot in the input
      if ((stakeInput.value.match(/\./g) || []).length > 1) {
        stakeInput.value = stakeInput.value.slice(0, -1); // Remove additional dots
      }
    });

    // Add event listener to close popup on overlay click
    overlay.onclick = closeStakePopup;

    // Add event listener for Enter key in input
    stakeInput.addEventListener('keypress', (event) => {
      if (event.key === 'Enter') {
        confirmStake();
      }
    });

    // Add event listeners to buttons
    document.getElementById('close_button').onclick = closeStakePopup;
    document.getElementById('stake_cancel_btn').onclick = closeStakePopup;
    document.getElementById('stake_confirm_btn').onclick = confirmStake;

    // Function to handle confirm action
    function confirmStake() {
      const stakeValue = stakeInput.value;
      window.BI_WIDGET.sendMessageToIframe('ENTERED_STAKE', stakeValue);
      closeStakePopup();
    }

    // Add close function to remove popup
    function closeStakePopup() {
      updateBetslipWidgetConfig();
      overlay.remove();
      popupContainer.remove();
    }
  }

  var interval = null;

  var receiveMessage = function ({
    event,
    iframe,
    path,
    dataClient,
    config,
    onScrollFunction = function () {}
  }) {
    if (event.data.client === dataClient) {
      var dataEvent = event.data.event;
      var { data } = event.data;
      var {
        onLogin = function () {},
        onRegister = function () {},
        onError = function () {},
        onMount = function () {}
      } = config;

      if (dataEvent === 'LOGIN') {
        onLogin(data);
      } else if (dataEvent === 'REGISTER') {
        onRegister(data);
      } else if (dataEvent === 'ERROR') {
        onError(data);
      } else if (dataEvent === 'MOUNT') {
        onMount(data);
      } else if (dataEvent === 'SSID') {
        localStorageSetItem(BI_WIDGET_SSID, data);
      } else if (dataEvent === 'CONTENT_HEIGHT') {
        var { style } = iframe;
        style.height = `${data}px`;
      } else if (dataEvent === 'URL_CHANGED') {
        window.history.replaceState(null, null, `${path}${data}`);
      } else if (dataEvent === 'SHOW_BETSLIP_INFO_BOX') {
        setBetslipInfoContainerVisibility(true);
        window.addEventListener('scroll', onScrollFunction);
      } else if (dataEvent === 'UPDATE_DISTANCE') {
        sendBetslipWidgetConfig(config);
      } else if (dataEvent === 'CLOSE_BETSLIP') {
        window.removeEventListener('scroll', onScrollFunction);
        enableScroll();
      } else if (dataEvent === 'HIDE_BETSLIP_INFO_BOX') {
        window.removeEventListener('scroll', onScrollFunction);
        setBetslipInfoContainerVisibility(false);
      } else if (dataEvent === 'MULTIPLE_OF_THE_DAY_ADD_TO_BETSLIP') {
        window.removeEventListener('scroll', onScrollFunction);
        scrollToBottom(config);
        sendBetslipWidgetConfig(config);
        window.BI_WIDGET.sendMessageToIframe('CLICK_ON_BETSLIP_INFO_BOX', '');
        setBetslipInfoContainerVisibility(false);
      } else if (dataEvent === 'PATHNAME_CHANGED') {
        scrollToFrameTop(config);
      } else if (dataEvent === 'DISABLE_SCROLL') {
        disableScroll();
        interval = setInterval(function () {
          var visualViewport = getVisualViewport(config);
          var orientation = window.screen.orientation.type;

          var landscapeOrientation =
            orientation === 'landscape-primary' ||
            orientation === 'landscape-secondary';
          if (
            prevVisualViewport < visualViewport ||
            (landscapeOrientation && prevVisualViewport > visualViewport)
          ) {
            enableScroll();
            scrollToBottom(config);
            sendBetslipWidgetConfig(config);
            setTimeout(function () {
              disableScroll();
            }, 200);
          }
        }, 400);
      } else if (dataEvent === 'ENABLE_SCROLL') {
        clearInterval(interval);
        enableScroll();
      } else if (dataEvent === 'WIDGET_BETS_COUNT_CHANGED') {
        if (data) {
          var betslipCountEl = document.getElementById(
            BI_WIDGET_BETSLIP_COUNT_ID
          );
          betslipCountEl.innerText = data;
          betsCount = data;
        } else {
          betsCount = 0;
        }
      } else if (dataEvent === 'ENABLE_BETSLIP_VISIBLE') {
        betslipInfoVisible = true;
        if (betsCount > 0) {
          setBetslipInfoContainerVisibility(true);
        }
        beforeOpeningBurgerMenuBetslipVisible = true;
      } else if (dataEvent === 'DISABLE_BETSLIP_VISIBLE') {
        setBetslipInfoContainerVisibility(false);
        betslipInfoVisible = false;
        beforeOpeningBurgerMenuBetslipVisible = false;
      } else if (dataEvent === 'BURGER_MENU_OPEN') {
        if (betslipInfoVisible) {
          beforeOpeningBurgerMenuBetslipVisible = true;
          setBetslipInfoContainerVisibility(false);
          betslipInfoVisible = false;
        }
      } else if (dataEvent === 'BURGER_MENU_CLOSE') {
        if (beforeOpeningBurgerMenuBetslipVisible) {
          betslipInfoVisible = true;
          if (betsCount > 0) {
            setBetslipInfoContainerVisibility(true);
          }
          beforeOpeningBurgerMenuBetslipVisible = false;
        }
      } else if (dataEvent === 'SESSION_EXPIRED') {
        onSessionExpired(iframe);
      } else if (dataEvent === 'ON_BET_INPUT_CLICK') {
        const { stake, translationsForStakePopup } = data || {};

        createStakePopup({
          stake,
          translationsForStakePopup,
          updateBetslipWidgetConfig() {
            sendBetslipWidgetConfig(config);
          }
        });
      } else {
        console.log(event.data, 'receive message');
      }
    }
  };

  window.BI_WIDGET.sendMessageToIframe = function (event, data) {
    window.document.getElementById(BI_WIDGET_ID).contentWindow.postMessage(
      {
        event,
        client: 'PARENT_WIDGET',
        data
      },
      window.BI_WIDGET.config.url
    );
  };

  var addEventListener = function ({ func, listener }) {
    if (window.BI_WIDGET[listener]) {
      window.removeEventListener('message', func);
    }

    window.BI_WIDGET[listener] = window.addEventListener('message', func);
  };

  window.BI_WIDGET.setLang = function (language) {
    window.BI_WIDGET.sendMessageToIframe('SET_LANG', language);
  };

  window.BI_WIDGET.logout = function (data) {
    window.BI_WIDGET.sendMessageToIframe('LOGOUT', data);
    localStorageRemoveItem(BI_WIDGET_SSID);
  };

  window.BI_WIDGET.unmount = function () {
    var biWidgetIframe = document.getElementById(BI_WIDGET_ID);
    var betHistoryIframe = document.getElementById(BI_WIDGET_BETS_HISTORY_ID);

    if (biWidgetIframe) {
      biWidgetIframe.parentNode.removeChild(biWidgetIframe);
      window.BI_WIDGET.APP_IS_INITIATED = false;
    }

    if (betHistoryIframe) {
      betHistoryIframe.parentNode.removeChild(betHistoryIframe);
      window.BI_WIDGET.BET_HISTORY_IS_INITIATED = false;
    }
  };

  window.BI_WIDGET.init = function (config) {
    if (!window.BI_WIDGET.APP_IS_INITIATED) {
      console.log(config, 'Init widget');
      window.BI_WIDGET.APP_IS_INITIATED = true;
      var onScrollFunction = function () {
        onScroll(config);
      };
      var widgetPathFromLocalStorage = localStorageGetItem(WIDGET_PATH);

      var url = widgetPathFromLocalStorage || config.url;
      window.BI_WIDGET.config.url = url;
      createBetslipInfoBox({ config, onScrollFunction });

      var localStorageToken = localStorageGetItem(BI_WIDGET_TOKEN);
      var localStorageSsid = localStorageGetItem(BI_WIDGET_SSID);
      if (localStorageSsid && config.token !== localStorageToken) {
        localStorageRemoveItem(BI_WIDGET_SSID);
      }
      localStorageSetItem(BI_WIDGET_TOKEN, config.token);
      var ifrm = document.createElement('iframe');
      if (window.BI_WIDGET.iframe) {
        ifrm = window.BI_WIDGET.iframe;
      }
      ifrm.setAttribute('id', BI_WIDGET_ID);
      var { path, lang, token, theme } = config;
      var queryParams = {
        token,
        parentUrl: window.location.origin,
        parentHostname: window.location.hostname,
        ssid: localStorageGetItem(BI_WIDGET_SSID),
        linkToCustomStyles: config.linkToCustomStyles,
        widgetInnerHeight: WIDGET_INNER_HEIGHT,
        theme
      };
      var pathAndQueryParams = getPathAndQueryParams(path, queryParams);
      ifrm.setAttribute('src', `${url}/${lang}${pathAndQueryParams}`);
      ifrm.style.width = '100%';
      ifrm.style.height = '100vh';
      ifrm.style.border = '0';
      window.BI_WIDGET.iframe = ifrm;
      config.element.appendChild(ifrm);

      var receiveMessageFunction = function (e) {
        receiveMessage({
          event: e,
          iframe: ifrm,
          path: config.path,
          dataClient: 'WIDGET',
          config,
          onScrollFunction
        });
      };

      addEventListener({
        func: receiveMessageFunction,
        listener: 'widgetListener'
      });
    } else {
      console.error(
        'The second attempt to initialize the widget, to run init() again, you must first call the "window.BI_WIDGET.unmount()" function.'
      );
    }
  };

  window.BI_WIDGET.initBetHistoryPage = function (config) {
    if (!window.BI_WIDGET.BET_HISTORY_IS_INITIATED) {
      console.log(config, 'Init bet history widget');
      window.BI_WIDGET.BET_HISTORY_IS_INITIATED = true;
      var widgetPathFromLocalStorage = localStorageGetItem(WIDGET_PATH);
      var url = widgetPathFromLocalStorage || config.url;
      var {
        element,
        width = '100%',
        height = '100vh',
        linkToCustomStyles,
        token,
        lang,
        theme
      } = config;
      window.BI_WIDGET.config.url = url;
      var localStorageToken = localStorageGetItem(BI_WIDGET_TOKEN);
      var localStorageSsid = localStorageGetItem(BI_WIDGET_SSID);
      if (localStorageSsid && token !== localStorageToken) {
        localStorageRemoveItem(BI_WIDGET_SSID);
      }
      localStorageSetItem(BI_WIDGET_TOKEN, token);
      var betHistoryIfrm = document.createElement('iframe');

      if (window.BI_WIDGET.betHistoryIfrm) {
        betHistoryIfrm = window.BI_WIDGET.betHistoryIfrm;
      }

      betHistoryIfrm.setAttribute('id', BI_WIDGET_BETS_HISTORY_ID);

      var betHistoryIfrmQueryParams = {
        parentUrl: window.location.origin,
        token,
        parentHostname: window.location.hostname,
        ssid: localStorageGetItem(BI_WIDGET_SSID),
        linkToCustomStyles,
        isBetHistoryPage: true,
        widgetInnerHeight: WIDGET_INNER_HEIGHT,
        theme
      };

      betHistoryIfrm.setAttribute(
        'src',
        `${url}/${lang}/bets-history?widget=${JSON.stringify(
          betHistoryIfrmQueryParams
        )}`
      );
      betHistoryIfrm.allow = 'clipboard-read; clipboard-write';
      betHistoryIfrm.style.width = width;
      betHistoryIfrm.style.height = height;
      betHistoryIfrm.style.border = '0';
      window.BI_WIDGET.betHistoryIfrm = betHistoryIfrm;
      element.appendChild(betHistoryIfrm);

      var receiveMessageFunction = function (e) {
        receiveMessage({
          event: e,
          iframe: betHistoryIfrm,
          path: config.path,
          dataClient: 'BET_HISTORY_WIDGET',
          config
        });
      };

      addEventListener({
        func: receiveMessageFunction,
        listener: 'betHistoryListener'
      });
    } else {
      console.error(
        'The second attempt to initialize the widget, to run init() again, you must first call the "window.BI_WIDGET.unmount()" function.'
      );
    }
  };
})();
