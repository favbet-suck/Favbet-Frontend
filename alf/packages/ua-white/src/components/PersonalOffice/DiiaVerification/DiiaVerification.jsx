import { useCallback, useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, QRCode } from '@alf/uikit';
import { useConfirmDocuments, useStatuses } from '@namespace/account';
import { getPathFromUrl } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  useAddSearchParams,
  useHistory,
  useSearchParams
} from '@namespace/router';
import { useConfirmDocumentsRedirectUrl } from '../ProfileData/hooks/useConfirmDocumentsRedirectUrl';

import styles from './index.module.css';

const QR_CODE_EXPIRATION_TIME = 170000;

const DiiaVerification = () => {
  const { urlSuccess, urlFailure } = useConfirmDocumentsRedirectUrl();
  const {
    isPassportInVerification,
    isPassportVerifiedByRisk,
    repeatedVerificationRequired
  } = useStatuses();
  const { qrCodeUrl } = useSearchParams();
  const { replace } = useHistory();
  const { t } = useI18n();

  const { isFetching, fetchDiiaFormUrl } = useConfirmDocuments({
    urlSuccess,
    urlFailure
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
    const isRepeatedVerificationDocsNotProvided =
      !isPassportInVerification && repeatedVerificationRequired;

    if (isRepeatedVerificationDocsNotProvided) {
      return;
    }

    if (isPassportInVerification || isPassportVerifiedByRisk) {
      const path = getPathFromUrl(urlSuccess);
      const { search } = new URL(urlSuccess);
      const redirectUrl = path + search;

      replace(redirectUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isPassportInVerification,
    isPassportVerifiedByRisk,
    repeatedVerificationRequired
  ]);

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
      <AText color="po_txt_color_1" size="m" breed="B">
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

      <Box top="m">
        {isQrCodeExpired ? (
          <Button
            intent="primary"
            processing={isFetching}
            onClick={genereteQrCode}
          >
            {t('web.documents.verification.buttons.refresh_qr')}
          </Button>
        ) : (
          <AText color="po_txt_color_3" size="m">
            {t('web.documents.verification.notifications.qr_instruction')}
          </AText>
        )}
      </Box>
    </Box>
  );
};

export default DiiaVerification;
