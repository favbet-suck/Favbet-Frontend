import { AText, Box, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { isRepeatedVerificationRequired } from '@namespace/user';

import styles from '../index.module.css';

export const VerificationInfoMessage = ({
  statuses,
  email,
  reverificationDueDate
}) => {
  const { t, f } = useI18n();
  const shouldShowRepeatedVerificationRequiredMessage =
    isRepeatedVerificationRequired(statuses);

  const DATE_FORMATS_TYPES = f.getFormats();
  const endDate = shouldShowRepeatedVerificationRequiredMessage
    ? f
        .getDateTime({ date: reverificationDueDate, fromUTC: true })
        .toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy)
    : '';

  const shouldShowBlock1 =
    statuses.isNotVerified || shouldShowRepeatedVerificationRequiredMessage;
  const shouldShowBlock2 = statuses.isPassportInVerification;
  const isEmpty = !shouldShowBlock1 && !shouldShowBlock2;

  if (isEmpty) {
    return null;
  }

  return (
    <Box direction="column">
      {shouldShowBlock1 && (
        <Box>
          <InfoMessage icon="info">
            <AText size="s" color="po_txt_color_3">
              {shouldShowRepeatedVerificationRequiredMessage
                ? t('web.personaloffice.documents.info.repeated', [endDate])
                : t('web.personaloffice.documents.verification.info')}
            </AText>
          </InfoMessage>
        </Box>
      )}

      {shouldShowBlock2 && (
        <Box>
          <AText
            size="s"
            color="po_txt_color_3"
            className={styles.documentsInVerificationMessage}
          >
            {t('web.profiledocuments.information.pending_1', [email])}

            <AText breed="B">
              {t('web.profiledocuments.information.pending_2')}
            </AText>
          </AText>
        </Box>
      )}
    </Box>
  );
};
