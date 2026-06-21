import { useCallback, useEffect, useState } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import {
  AdditionalDocumentsForm,
  DOCUMENT_STATUSES,
  useConfirmDocuments,
  useStatuses
} from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useAccountStatuses } from '@namespace/user/src/store';
import { VERIFICATION_STATUS_TEXT } from '../../constants';

export const VerificationStatusContainer = ({
  status = '',
  email,
  isWithoutButton = false,
  uploadAdditionalInfoDocTypes
}) => {
  const { t } = useI18n();
  const [isAdditionalInfoFormShown, setIsAdditionalInfoFormShown] =
    useState(false);
  const { push } = useHistory();
  const { kycaidVerification, profilePage } = useGeneralRoutes();
  const { isFetching: isFetchingMakePhoto, fetchBankIDFormUrl } =
    useConfirmDocuments({
      urlSuccess: `${window.location.origin}${profilePage}`
    });

  const { showVerification = false } = useAccountStatuses();

  const { documentStatusFormatStatus } = useStatuses({
    isOtherSensitive: true
  });

  const onBankIDVerifying = useCallback(async () => {
    const url = await fetchBankIDFormUrl({ hasDocumentTypeId: false });

    if (url) {
      push(`${kycaidVerification}?kycaidUrl=${url}`);
    }
  }, [fetchBankIDFormUrl]);

  useEffect(() => {
    setIsAdditionalInfoFormShown(false);
  }, [status]);

  const { title, subTitle, button, icon } =
    VERIFICATION_STATUS_TEXT[status] || {};

  const { color, name = '', fill } = icon || {};

  const showAdditionalInfoForm = () =>
    setIsAdditionalInfoFormShown(!isAdditionalInfoFormShown);

  const showVerificationButton =
    !isAdditionalInfoFormShown &&
    !isWithoutButton &&
    showVerification &&
    !!button.length;

  return (
    <Box gap="m" direction="column">
      <Box gap="s" align="center">
        <Icon fill={fill} name={name} color={color} size="xl" />
        <Box direction="column" gap="xxs">
          <AText size="m" breed="B" color="po_txt_color_1">
            {t(title)}
          </AText>
          {!!subTitle && (
            <AText size="s" breed="R" color="po_txt_color_1">
              {t(subTitle, [email])}
            </AText>
          )}
        </Box>
      </Box>
      {showVerificationButton && (
        <Button
          size="l"
          isNextButton={true}
          onClick={
            documentStatusFormatStatus === DOCUMENT_STATUSES.NOT_VERIFIED
              ? onBankIDVerifying
              : showAdditionalInfoForm
          }
          processing={isFetchingMakePhoto}
        >
          <AText breed="B" size="m">
            {t(button)}
          </AText>
        </Button>
      )}
      {isAdditionalInfoFormShown && (
        <AdditionalDocumentsForm
          documents={uploadAdditionalInfoDocTypes}
          shouldRedirect={false}
        />
      )}
    </Box>
  );
};
