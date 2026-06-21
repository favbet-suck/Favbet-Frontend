import { FC } from 'react';
import { Iframe } from '@alf/uikit';
import { PaymentSystemResultFormIframe } from '../PaymentSystemResultFormIframe';

import styles from './index.module.css';

interface WithdrawResultProps {
  data: {
    redirectMethod?: string;
    apiRedirectUrl?: string;
    response: string | Record<string, unknown>;
  };
  setResultData: (v: null) => void;
}

export const WithdrawResult: FC<WithdrawResultProps> = ({
  data,
  setResultData
}) => {
  const { redirectMethod, apiRedirectUrl, response } = data;

  if (redirectMethod === 'form_iframe') {
    return (
      <PaymentSystemResultFormIframe
        formData={response as Record<string, unknown>}
        action={apiRedirectUrl as string}
      />
    );
  }

  if (redirectMethod === 'redirect_iframe') {
    return <Iframe src={apiRedirectUrl} className={styles.iframe} />;
  }

  if (redirectMethod === 'redirect_url' && apiRedirectUrl) {
    window.location.href = apiRedirectUrl;
  }

  setResultData(null);
  return null;
};
