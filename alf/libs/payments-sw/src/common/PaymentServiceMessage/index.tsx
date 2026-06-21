import { FC } from 'react';
import { InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

interface PaymentServiceMessageProps {
  message: string;
}

export const PaymentServiceMessage: FC<PaymentServiceMessageProps> = ({
  message
}) => {
  const { t } = useI18n();

  return (
    <InfoMessage breed="B" color="txt_color_3" className={styles.infoMessage}>
      {t(message)}
    </InfoMessage>
  );
};
