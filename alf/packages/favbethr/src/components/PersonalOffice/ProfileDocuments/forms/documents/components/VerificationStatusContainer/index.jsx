import { AText, Box, InfoMessage } from '@alf/uikit';
import { AccountStatusBar } from '@namespace/account';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const VerificationStatusContainer = ({
  showInfoMessage,
  statuses,
  email,
  reverificationDueDate,
  shouldShowRepeatedVerificationRequiredMessage
}) => {
  const { t, f } = useI18n();

  const DATE_FORMATS_TYPES = f.getFormats();

  const endDate = f
    .getDateTime({ date: reverificationDueDate, fromUTC: true })
    .toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy);

  return (
    <Box className={styles.profileDataHeader} direction="column">
      {showInfoMessage && (
        <Box bottom="m" className={styles.infoMessageContainer}>
          <InfoMessage icon="info">
            <AText className={styles.infoText} size="s" color="po_txt_color_3">
              {shouldShowRepeatedVerificationRequiredMessage
                ? t('web.personaloffice.documents.info.repeated', [endDate])
                : t('personalOffice.documents.verification.info')}
            </AText>
          </InfoMessage>
        </Box>
      )}

      <Box direction="column">
        <AccountStatusBar
          statusBarClassName={styles.statusBar}
          status={statuses.documentStatusFormatStatus}
          labelProps={{
            breed: 'B',
            color: 'po_txt_color_1'
          }}
          statuses={statuses}
        />

        {statuses.isPassportInVerification && (
          <Box top="-6px">
            <AText className={styles.documentsInVerificationMessage}>
              {t('profileDocuments.information.pending_1', [email])}

              <AText breed="B">
                {t('profileDocuments.information.pending_2')}
              </AText>
            </AText>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default VerificationStatusContainer;
