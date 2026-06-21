import { FC } from 'react';
import { Iframe } from '@alf/uikit';
import { PaymentSystemResultForm } from '../PaymentSystemResultForm';

import styles from './index.module.css';

interface PaymentSystemResultFormIframeProps {
  formData: Record<string, unknown>;
  action: string;
}

export const PaymentSystemResultFormIframe: FC<
  PaymentSystemResultFormIframeProps
> = ({ formData, action }) => {
  return (
    <>
      <PaymentSystemResultForm
        formData={formData}
        action={action}
        target="depositIframe"
      />
      <Iframe src="" name="depositIframe" className={styles.iframe} />
    </>
  );
};
