import { AText, Box, Button } from '@alf/uikit';
import { DOCUMENT_STATUSES, useStatuses } from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useAccountStatuses } from '@namespace/user/src/store';
import { AccountVerification } from '../AccountVerification';
import { VerificationStatusInfo } from '../VerificationStatusInfo';

export const VerificationStatusContainer = () => {
  const accountStatuses = useAccountStatuses();
  const { isPassportInVerification, isAdditionalInformationRequired } =
    accountStatuses;
  const showRepeatedStatus =
    !isPassportInVerification && !isAdditionalInformationRequired;

  const { documentStatusFormatStatus: userStatus } = useStatuses({
    isOtherSensitive: true,
    isRepeatedSensitive: showRepeatedStatus
  });

  const requiresVerification =
    userStatus === DOCUMENT_STATUSES.NOT_VERIFIED ||
    userStatus === DOCUMENT_STATUSES.REPEATED_VERIFICATION_REQUIRED;

  const { t } = useI18n();
  const { additionalInformationRequired } = useGeneralRoutes();
  const { push } = useHistory();

  const onClick = () => {
    if (additionalInformationRequired) {
      push(additionalInformationRequired);
    }
  };

  return (
    <Box gap="m" direction="column">
      <VerificationStatusInfo />

      {requiresVerification && <AccountVerification />}
      {userStatus ===
        DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER && (
        <Button size="xl" isNextButton={true} onClick={onClick}>
          <AText breed="B" size="xl">
            {t('web.profile.additional.info.button')}
          </AText>
        </Button>
      )}
    </Box>
  );
};
