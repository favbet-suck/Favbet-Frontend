import { useEffect } from 'react';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

const ANJOUAN_LICENSE_ID = '92042734-a4c5-49ca-809d-7ffb6983a7bd';
const ANJOUAN_LICENSE_SCRIPT_KEY = 'anj_92042734_a4c5_49ca_809d_7ffb6983a7bd';

export const AnjouanLicense = () => {
  useEffect(() => {
    const script = document.createElement('script');

    script.src = `https://${ANJOUAN_LICENSE_ID}.snippet.anjouangaming.org/anj-seal.js`;
    script.async = true;
    script.onload = () => {
      if (
        window[ANJOUAN_LICENSE_SCRIPT_KEY] &&
        window[ANJOUAN_LICENSE_SCRIPT_KEY].init &&
        typeof window[ANJOUAN_LICENSE_SCRIPT_KEY].init === 'function'
      ) {
        try {
          window[ANJOUAN_LICENSE_SCRIPT_KEY].init();
        } catch {
          // ignore error here
        }
      }
    };

    document.head.appendChild(script);
  }, []);

  return (
    <Box
      id={`anj-${ANJOUAN_LICENSE_ID}`}
      data-anj-seal-id={ANJOUAN_LICENSE_ID}
      data-anj-image-type="basic-small"
      className={styles.iconWrapper}
    />
  );
};
