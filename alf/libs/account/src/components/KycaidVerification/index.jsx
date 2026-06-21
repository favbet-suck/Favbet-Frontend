import { Iframe } from '@alf/uikit';
import { useSearchParams } from '@namespace/router';

import styles from './index.module.css';

export const KycaidVerification = () => {
  const { kycaidUrl } = useSearchParams();

  if (!kycaidUrl) {
    return null;
  }

  return (
    <Iframe
      src={kycaidUrl}
      title="kycaid-iframe"
      data-role="kycaid-iframe"
      className={styles.container}
      allowsInlineMediaPlayback={true}
      allow="microphone *;camera *;midi *;encrypted-media *;clipboard-read;clipboard-write;"
    />
  );
};
