import { AText, Box, InfoMessage } from '@alf/uikit';
import { AccountStatusBar } from '@namespace/account';
import { useI18n } from '@namespace/i18n';
import AdditionalDocumentsForm from '../../common/AdditionalDocumentsForm';
import { AdditionalInfoStatuses } from './AdditionalInfoStatuses';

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
  additionalInfoRequestedNoEmail
}) => {
  const { t, f } = useI18n();

  const { isAdditionalInformationRequired, isAdditionalInfoRequested } =
    statuses;

  const DATE_FORMATS_TYPES = f.getFormats();

  const endDate = f
    .getDateTime({ date: reverificationDueDate, fromUTC: true })
    .toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy);

  const isPhoneUserInfoRequired = isAdditionalInformationRequired && !email;

  const showPhoneUserDocTypeOtherMessage =
    isPhoneUserInfoRequired &&
    !isAdditionalInfoRequested &&
    additionalInfoDocTypeOther === ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE;

  const showPhoneUserUploadDocForm = Boolean(
    isPhoneUserInfoRequired && uploadAdditionalInfoDocTypes?.length
  );

  const showAdditionalDocumentsForm =
    (isAdditionalInformationRequired && email) || isAdditionalInfoRequested;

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
          statusComponent={
            isAdditionalInfoRequested ? AdditionalInfoStatuses : null
          }
        />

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

        {(showAdditionalDocumentsForm || showPhoneUserUploadDocForm) && (
          <AdditionalDocumentsForm
            documents={uploadAdditionalInfoDocTypes}
            email={email}
            additionalInfoRequestedNoEmail={additionalInfoRequestedNoEmail}
            type={isAdditionalInfoRequested ? 'manual' : 'default'}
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
