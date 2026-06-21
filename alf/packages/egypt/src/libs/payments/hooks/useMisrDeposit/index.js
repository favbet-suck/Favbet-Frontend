import { useCallback, useEffect, useState } from 'react';

const MISR_SDK_URL =
  'https://banquemisr.gateway.mastercard.com/static/checkout/checkout.min.js';
const MISR_SDK_ID = 'misr-sdk';

export const useMisrDeposit = () => {
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  useEffect(() => {
    if (document.getElementById(MISR_SDK_ID)) {
      setIsScriptLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.id = MISR_SDK_ID;
    script.src = MISR_SDK_URL;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      setIsScriptLoaded(true);
    };
    script.onerror = () => {
      setIsScriptLoaded(false);
    };
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    if (document.querySelector('[data-name="misr-custom-style"]')) {
      return;
    }

    const css = `
      #hc-comms-layer-iframe {
        display: none !important;
      }
    `;
    const head = document.head || document.getElementsByTagName('head')[0];
    const style = document.createElement('style');
    style.dataset.name = 'misr-custom-style';
    head.appendChild(style);
    style.appendChild(document.createTextNode(css));
  }, []);

  const onInitPaymentPage = useCallback(
    async (sessionId) => {
      if (!isScriptLoaded) {
        return;
      }
      window.Checkout.configure({
        session: {
          id: sessionId
        }
      });
      window.Checkout.showPaymentPage();
    },
    [isScriptLoaded]
  );

  return {
    onInitPaymentPage
  };
};
