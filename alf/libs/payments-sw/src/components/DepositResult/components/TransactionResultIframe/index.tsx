import { ComponentProps, ReactElement } from 'react';
import { Iframe } from '@alf/uikit';

import styles from './index.module.css';

type TransactionResultIframeProps = ComponentProps<typeof Iframe>;

export const TransactionResultIframe = (
  props: TransactionResultIframeProps
): ReactElement => {
  return (
    <Iframe
      className={styles.iframe}
      allow="accelerometer; autoplay; camera; encrypted-media; gyroscope; payment"
      {...props}
    />
  );
};
