import { AText, Box } from '@alf/uikit';
import {
  ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE,
  useStatuses
} from '@namespace/account';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  useAccountStatuses,
  useUserOptions,
  useUserStore
} from '@namespace/user/src/store';
import {
  VERIFICATION_STATUS_ADDITIONAL_INFO_BY_CODE,
  VERIFICATION_STATUS_TEXT
} from '../../constants';

export const VerificationStatusInfo = () => {
  const { t } = useI18n();

  const email = useUserStore('email');
  const { reverificationDueDate, additionalInfoDocTypeOther } = useUserOptions([
    'reverificationDueDate'
  ]);
  const { isPassportInVerification, isAdditionalInformationRequired } =
    useAccountStatuses();

  const showRepeatedStatus =
    !isPassportInVerification && !isAdditionalInformationRequired;

  const { documentStatusFormatStatus: status } = useStatuses({
    isOtherSensitive: true,
    isRepeatedSensitive: showRepeatedStatus
  });

  const { f } = useI18n();

  const DATE_FORMATS_TYPES = f.getFormats();

  const endDate = f
    .getDateTime({ date: reverificationDueDate, fromUTC: true })
    .toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy);

  const { title, subTitle, subTitle2, icon, additionalInfo } =
    additionalInfoDocTypeOther === ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE
      ? VERIFICATION_STATUS_ADDITIONAL_INFO_BY_CODE[additionalInfoDocTypeOther]
      : VERIFICATION_STATUS_TEXT[status] || {};

  const { color, name = '', fill } = icon || {};

  return (
    <>
      <Box gap="s" align="center">
        <Icon fill={fill} name={name} color={color} size="xl" />
        <Box direction="column">
          <AText size="m" breed="B" color="po_txt_color_1">
            {t(title)}
          </AText>
          {!!subTitle && (
            <AText size="s" breed="R" color="po_txt_color_1">
              {t(subTitle, [email])}
            </AText>
          )}
          {!!subTitle2 && (
            <AText size="s" breed="R" color="po_txt_color_1">
              {t(subTitle2)}
            </AText>
          )}
        </Box>
      </Box>
      {!!additionalInfo && (
        <AText size="s" breed="B" color="po_txt_color_1">
          {t(additionalInfo, [endDate])}
        </AText>
      )}
    </>
  );
};
