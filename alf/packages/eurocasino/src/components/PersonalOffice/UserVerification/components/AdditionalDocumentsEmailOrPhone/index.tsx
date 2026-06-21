import { AText, Box } from '@alf/uikit';
import {
  ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE,
  useStatuses
} from '@namespace/account';
import { useI18n } from '@namespace/i18n';
import { useUserOptions, useUserStore } from '@namespace/user/src/store';
import {
  VERIFICATION_STATUS_ADDITIONAL_INFO_BY_CODE,
  VERIFICATION_STATUS_TEXT
} from '../../../constants';

type VerificationText = {
  subTitle?: string;
  subTitle2?: string;
};

export const AdditionalDocumentsEmailOrPhone = () => {
  const { t } = useI18n();
  const email = useUserStore('email');
  const { additionalInfoDocTypeOther } = useUserOptions([
    'additionalInfoDocTypeOther'
  ]);

  const { documentStatusFormatStatus: status } = useStatuses({
    isOtherSensitive: true
  });

  const isNoEmailCase =
    additionalInfoDocTypeOther === ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE;

  const { subTitle, subTitle2 }: VerificationText = isNoEmailCase
    ? VERIFICATION_STATUS_ADDITIONAL_INFO_BY_CODE[
        ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE
      ]
    : VERIFICATION_STATUS_TEXT[status];

  return (
    <Box direction="column" align="center">
      {!!subTitle && (
        <AText color="po_txt_color_1" breed="BU" size="m" align="center">
          {t(subTitle, [email])}
        </AText>
      )}
      {!!subTitle2 && (
        <AText color="po_txt_color_1" breed="BU" size="m" align="center">
          {t(subTitle2)}
        </AText>
      )}
    </Box>
  );
};
