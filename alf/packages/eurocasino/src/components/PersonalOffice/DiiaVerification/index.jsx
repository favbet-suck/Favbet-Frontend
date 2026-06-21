import { useCallback, useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, QRCode } from '@alf/uikit';
import {
  DOCUMENT_STATUSES,
  useConfirmDocuments,
  useStatuses
} from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import {
  useAddSearchParams,
  useHistory,
  useSearchParams
} from '@namespace/router';

import styles from './index.module.css';

const QR_CODE_EXPIRATION_TIME = 170000;

const DiiaVerification = () => {
  const { qrCodeUrl } = useSearchParams();
  const { t } = useI18n();
  const { documentStatusFormatStatus: userStatus } = useStatuses({
    isRepeatedSensitive: true
  });
  const { replace } = useHistory();

  const { profilePage, deposit } = useGeneralRoutes();
  const urlSuccess = `${origin}${profilePage}?isRedirectedFromDiia=true`;
  const urlFailure = `${origin}${profilePage}`;

  const { isFetching, fetchDiiaFormUrl } = useConfirmDocuments({
    urlSuccess,
    urlFailure,
    shouldFetchOptions: true
  });

  const [qrCode, setQrCode] = useState(qrCodeUrl);
  const [isQrCodeExpired, setIsQrCodeExpired] = useState(false);

  const addSearchParams = useAddSearchParams();

  const genereteQrCode = useCallback(async () => {
    const url = await fetchDiiaFormUrl();

    setQrCode(url);
    setIsQrCodeExpired(false);
  }, [fetchDiiaFormUrl]);

  useEffect(() => {
    if (userStatus === DOCUMENT_STATUSES.PENDING) {
      replace(profilePage);
    }
    if (userStatus === DOCUMENT_STATUSES.VERIFIED) {
      replace(deposit);
    }
  }, [userStatus]);

  useEffect(() => {
    setTimeout(() => {
      setIsQrCodeExpired(true);
    }, [QR_CODE_EXPIRATION_TIME]);
  }, [qrCode]);

  useEffect(() => {
    if (qrCodeUrl) {
      addSearchParams({ qrCodeUrl: undefined });
      return;
    }
    genereteQrCode();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Box direction="column" align="center" className={styles.wrapper}>
      <AText color="po_txt_color_1" size="l" breed="B" className={styles.title}>
        {t('web.documents.verification.notifications.scan_qr')}
      </AText>
      {qrCode && (
        <Box
          className={clsx([
            styles.qrCodeWrapper,
            isQrCodeExpired && styles.expired
          ])}
        >
          <QRCode value={qrCode} size="166" />
        </Box>
      )}

      <Box top="ms" className={styles.actionContainer}>
        {isQrCodeExpired ? (
          <Box className={styles.button}>
            <Button
              intent="primary"
              processing={isFetching}
              onClick={genereteQrCode}
              fullWidth={true}
            >
              {t('web.documents.verification.buttons.refresh_qr')}
            </Button>
          </Box>
        ) : (
          <AText color="po_txt_color_1" size="m" align="center">
            {t('web.documents.verification.notifications.qr_instruction')}
          </AText>
        )}
      </Box>
    </Box>
  );
};

export default DiiaVerification;
