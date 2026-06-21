import { useMemo } from 'react';
import { useSportsSettings } from '@namespace/cms';
import { useHead } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { SPORTRADAR_LANG } from '../../constants';

export const OneEventHelmet = () => {
  const { language } = useI18n();
  const { sportRadarWidgetUrl } = useSportsSettings();

  const head = useMemo(() => {
    if (!sportRadarWidgetUrl || window.IS_SSR) {
      return null;
    }

    const params = {
      theme: false,
      ...(SPORTRADAR_LANG[language] && { language: SPORTRADAR_LANG[language] })
    };

    return {
      script: [
        {
          key: `${language}_${sportRadarWidgetUrl}`,
          innerHTML: `
            (function(a, b, c, d, e, f, g, h, i) {
              a[e] ||
                ((i = a[e] = function() {
                  (a[e].q = a[e].q || []).push(arguments);
                }),
                (i.l = 1 * new Date()),
                (i.o = f),
                (g = b.createElement(c)),
                ([h] = b.getElementsByTagName(c)),
                (g.async = 1),
                (g.src = d),
                g.setAttribute('n', e),
                h.parentNode.insertBefore(g, h));
            })(window, document, 'script', '${sportRadarWidgetUrl}', 'SIR', ${JSON.stringify(params)})
          `
        }
      ]
    };
  }, [language, sportRadarWidgetUrl]);

  useHead(head);

  return null;
};
