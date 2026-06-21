// https://gist.github.com/diachedelic/0d60233dab3dcae3215da8a4dfdcd434

interface DeepLinkerOptions {
  onReturn?: () => void;
  onFallback?: () => void;
  onIgnored?: () => void;
}

// For improove this logic, can reserch
// https://ionicframework.com/docs/native/app-availability
// https://github.com/adjust/ios_sdk#deeplinking-deferred
// https://developer.apple.com/library/archive/documentation/General/Conceptual/AppSearch/UniversalLinks.html
// https://support.appsflyer.com/hc/en-us/articles/208874366-OneLink-2-4-Sending-existing-users-to-open-your-app

function DeepLinker(options: DeepLinkerOptions) {
  if (!options) {
    throw new Error('no options');
  }

  let hasFocus = true;
  let didHide = false;

  // window is blurred when dialogs are shown
  function onBlur() {
    hasFocus = false;
  }

  // document is hidden when native app is shown or browser is backgrounded
  function onVisibilityChange(e: Event) {
    if ((e.target as Document).visibilityState === 'hidden') {
      didHide = true;
    }
  }

  // window is focused when dialogs are hidden, or browser comes into view
  function onFocus() {
    if (didHide) {
      if (options.onReturn) {
        options.onReturn();
      }

      didHide = false; // reset
    }
    // ignore duplicate focus event when returning from native app on
    // iOS Safari 13.3+
    else if (!hasFocus && options.onFallback) {
      // wait for app switch transition to fully complete - only then is
      // 'visibilitychange' fired
      setTimeout(() => {
        // if browser was not hidden, the deep link failed
        if (!didHide && options.onFallback) {
          options.onFallback();
        }
      }, 2000);
    }

    hasFocus = true;
  }

  // add/remove event listeners
  // `mode` can be "add" or "remove"
  function bindEvents(mode: 'add' | 'remove') {
    const events: [EventTarget, string, EventListenerOrEventListenerObject][] =
      [
        [window, 'blur', onBlur],
        [document, 'visibilitychange', onVisibilityChange],
        [window, 'focus', onFocus]
      ];

    for (const [target, event, handler] of events) {
      target[`${mode}EventListener`](event, handler);
    }
  }

  // add event listeners
  bindEvents('add');

  // expose public API
  return {
    destroy: bindEvents.bind(null, 'remove'),
    openURL: (url: string) => {
      // it can take a while for the dialog to appear
      const dialogTimeout = 500;

      setTimeout(() => {
        if (hasFocus && options.onIgnored) {
          options.onIgnored();
        }
      }, dialogTimeout);

      window.location.href = url;
    }
  };
}

export default DeepLinker;
