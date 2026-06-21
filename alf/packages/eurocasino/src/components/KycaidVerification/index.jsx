import { Iframe } from '@alf/uikit';
import { useSearchParams } from '@namespace/router';

import styles from './index.module.css';

export const KycaidVerification = () => {
  const { kycaidUrl } = useSearchParams();

  if (kycaidUrl) {
    return (
      <Iframe
        data-role="kycaid-iframe"
        title="kycaid-iframe"
        src={kycaidUrl}
        className={styles.container}
        allow="microphone *;camera *;midi *;encrypted-media *;clipboard-read;clipboard-write;"
        allowsInlineMediaPlayback={true}
      />
    );
  }
  return null;
};
