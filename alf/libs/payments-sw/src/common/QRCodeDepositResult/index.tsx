import { FC, useState } from 'react';
import { Box } from '@alf/uikit';
import QRCode from './QRCode';
import TrxInfo from './TrxInfo';

import styles from './index.module.css';

interface QRCodeDepositResultProps {
  formData: { [key: string]: unknown };
  operationId: string;
}

export const QRCodeDepositResult: FC<QRCodeDepositResultProps> = ({
  formData,
  operationId
}) => {
  const [qrCodeView, setQRCodeView] = useState(true);
  const showTransactionInfo = () => setQRCodeView(false);

  return (
    <Box justify="center" top="l">
      <Box direction="column" align="center" className={styles.wrapper}>
        {qrCodeView ? (
          <QRCode
            formData={formData}
            showTransactionInfo={showTransactionInfo}
          />
        ) : (
          <TrxInfo operationId={operationId} />
        )}
      </Box>
    </Box>
  );
};
