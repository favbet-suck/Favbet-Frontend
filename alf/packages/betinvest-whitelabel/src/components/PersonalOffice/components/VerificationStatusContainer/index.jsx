import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import {
  DOCUMENT_STATUSES,
  useConfirmDocuments,
  useStatuses
} from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { VERIFICATION_STATUS_TEXT } from '../../constants';

export const VerificationStatusContainer = ({
  status = '',
  email,
  isWithoutButton = false
}) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { accountVerification, kycaidVerification, profilePage } =
    useGeneralRoutes();
  const { isFetching: isFetchingMakePhoto, fetchBankIDFormUrl } =
    useConfirmDocuments({
      urlSuccess: `${window.location.origin}${profilePage}`
    });

  const { documentStatusFormatStatus } = useStatuses({
    isOtherSensitive: true
  });

  const onBankIDVerifying = useCallback(async () => {
    const url = await fetchBankIDFormUrl({ hasDocumentTypeId: false });

    if (url) {
      push(`${kycaidVerification}?kycaidUrl=${url}`);
    }
  }, [fetchBankIDFormUrl]);

  const onClick = () => {
    if (accountVerification) {
      push(accountVerification);
    }
  };

  const { title, subTitle, button, icon } =
    VERIFICATION_STATUS_TEXT[status] || {};

  const { color, name = '', fill } = icon || {};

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
      {!isWithoutButton && !!button.length && (
        <Button
          size="l"
          isNextButton={true}
          onClick={
            documentStatusFormatStatus === DOCUMENT_STATUSES.NOT_VERIFIED
              ? onBankIDVerifying
              : onClick
          }
          processing={isFetchingMakePhoto}
        >
          <AText breed="B" size="m">
            {t(button)}
          </AText>
        </Button>
      )}
    </Box>
  );
};
