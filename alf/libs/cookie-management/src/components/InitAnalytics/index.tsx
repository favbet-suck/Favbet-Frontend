import { useMemo } from 'react';
import { useCookieManagementEnabled, useOtherSettings } from '@namespace/cms';
import { useHead } from '@namespace/common';
import { COOKIE_MANAGEMENT_TYPES } from '@namespace/helpers';
import { useCookieManagementStore } from '../../store';

export const InitAnalytics = () => {
  const { analytics = {} } = useOtherSettings();
  const { googleTag: gTagConfig, facebookPixel, hotjar } = analytics;

  const { cookieManagementType } = useCookieManagementStore();

  const cookieManagementEnabled = useCookieManagementEnabled();

  const IS_ANALYTICAL = cookieManagementType?.includes(
    COOKIE_MANAGEMENT_TYPES.ANALYTICAL
  );

  const turnAnalyticLibsOn =
    process.env.NODE_ENV !== 'development' ||
    import.meta.env.TURN_ANALYTIC_LIBS_ON === 'true';

  const shouldInitializeAnalytics =
    !window.isAutomationTestRun &&
    (gTagConfig || facebookPixel || hotjar) &&
    ((cookieManagementType?.length && turnAnalyticLibsOn && IS_ANALYTICAL) ||
      (!cookieManagementEnabled &&
        turnAnalyticLibsOn &&
        window.analyticsInTemplateDisabled));

  const head = useMemo(() => {
    if (!shouldInitializeAnalytics) {
      return null;
    }

    const script = [
      gTagConfig && {
        key: 'google-tag-config',
        innerHTML: `
          var googleTagConfig = ${JSON.stringify(gTagConfig)};
          var googleKeys = googleTagConfig[window.location.hostname] || googleTagConfig.default;        
        `
      },

      // Google Tag Manager
      gTagConfig && {
        key: 'google-tag-manager',
        innerHTML: `
          (function(w,d,s,l,i){
            w[l]=w[l]||[];
            w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),
              dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;
            j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer',googleKeys.GTM);
        `
      },
      // End Google Tag Manager

      // Global site tag (gtag.js) - Google Analytics
      gTagConfig && {
        key: 'global-site-tag',
        innerHTML: `
          if (googleKeys.GA) { 
            var googleTag = document.createElement('script'); 
            googleTag.setAttribute('async', ''); 
            googleTag.src = 'https://www.googletagmanager.com/gtag/js?id=' + googleKeys.GA; 
            var firstScriptTag = document.getElementsByTagName('script')[0]; 
            firstScriptTag.parentNode.insertBefore(googleTag, firstScriptTag); 
          }
        `
      },

      hotjar && {
        key: 'hotjar',
        innerHTML: `
          var hotjarConfig = ${JSON.stringify(hotjar)};
          (function(h,o,t,j,a,r){
            h.hj=h.hj||function(){
              (h.hj.q=h.hj.q||[]).push(arguments)
            };
            h._hjSettings={hjid:hotjarConfig.hjid,hjsv:hotjarConfig.hjsv};
            a=o.getElementsByTagName('head')[0];
            r=o.createElement('script');r.async=1;
            r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
            a.appendChild(r);
          })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
        `
      },

      facebookPixel?.id && {
        key: 'facebook-pixel',
        innerHTML: `
          /* Facebook Pixel Code */
          !function(f,b,e,v,n,t,s){
          if(f.fbq)return;
          n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];
          t=b.createElement(e);t.async=!0;
          t.src=v;
          s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)
          }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
          
          fbq('init','${facebookPixel?.id}');
          fbq('track','PageView');
        `,
        tagPosition: 'head'
      }
    ];

    const noscript = [
      {
        key: 'fb-pixel-noscript',
        innerHTML: `
          <img height="1" width="1" style="display:none"
          src="https://www.facebook.com/tr?id=${facebookPixel?.id}&ev=PageView&noscript=1"/>
        `,
        tagPosition: 'bodyClose'
      }
    ];

    return { script, noscript };
  }, [facebookPixel?.id, gTagConfig, hotjar, shouldInitializeAnalytics]);

  useHead(head);

  return null;
};
