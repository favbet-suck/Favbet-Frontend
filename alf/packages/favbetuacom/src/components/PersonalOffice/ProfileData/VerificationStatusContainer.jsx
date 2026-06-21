import { AText, Box, InfoMessage } from '@alf/uikit';
import { AccountStatusBar } from '@namespace/account';
import { useI18n } from '@namespace/i18n';
import AdditionalDocumentsForm from '../../common/AdditionalDocumentsForm';

import styles from './index.module.css';

const ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE = 100;

const VerificationStatusContainer = ({
  showInfoMessage,
  statuses,
  uploadAdditionalInfoDocTypes,
  email,
  reverificationDueDate,
  shouldShowRepeatedVerificationRequiredMessage,
  additionalInfoDocTypeOther,
  isVerifiedUser
}) => {
  const { t, f } = useI18n();

  const DATE_FORMATS_TYPES = f.getFormats();

  const endDate = f
    .getDateTime({ date: reverificationDueDate, fromUTC: true })
    .toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy);

  const isPhoneUserInfoRequired =
    statuses.isAdditionalInformationRequired && !email;
  const showPhoneUserDocTypeOtherMessage =
    isPhoneUserInfoRequired &&
    additionalInfoDocTypeOther === ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE;
  const showPhoneUserUploadDocForm = Boolean(
    isPhoneUserInfoRequired && uploadAdditionalInfoDocTypes?.length
  );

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
        {!isVerifiedUser && (
          <AccountStatusBar
            statusBarClassName={styles.statusBar}
            status={statuses.documentStatusFormatStatus}
            labelProps={{
              breed: 'B',
              color: 'po_txt_color_1'
            }}
            statuses={statuses}
          />
        )}

        {showPhoneUserDocTypeOtherMessage && (
          <Box top="-6px">
            <AText className={styles.isAdditionalInformationRequired}>
              {t(
                'web.personaloffice.documents.additionalInformation.other.noemail1'
              )}
              <br />
              <AText>
                {t(
                  'web.personaloffice.documents.additionalInformation.other.noemail2'
                )}
              </AText>
            </AText>
          </Box>
        )}

        {((statuses.isAdditionalInformationRequired && email) ||
          showPhoneUserUploadDocForm) && (
          <AdditionalDocumentsForm
            documents={uploadAdditionalInfoDocTypes}
            email={email}
          />
        )}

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
