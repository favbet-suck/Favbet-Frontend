import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useHead } from '@namespace/common';

type CustomCode = {
  js?: string[];
  css?: string[];
};

export const CustomHeadAssets = () => {
  const { customCode = {} } = useOtherSettings();
  const { js: linksToCustomScripts, css: linksToCustomStyles } =
    customCode as CustomCode;

  const head = useMemo(() => {
    if (isEmpty(linksToCustomScripts) && isEmpty(linksToCustomStyles)) {
      return null;
    }

    return {
      link: linksToCustomStyles?.map((href) => ({
        key: href,
        rel: 'stylesheet',
        href
      })),
      script: linksToCustomScripts?.map((src) => ({
        key: src,
        src,
        defer: true
      }))
    };
  }, [linksToCustomScripts, linksToCustomStyles]);

  useHead(head);

  return null;
};
