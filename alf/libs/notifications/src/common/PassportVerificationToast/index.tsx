import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import VerificationStatusNotification from '../VerificationStatusNotification';

type PassportVerificationToastProps = {
  onClose: () => void;
};

const PassportVerificationToast = ({
  onClose
}: PassportVerificationToastProps) => {
  const { t } = useI18n();
  const email = useUserStore('email');
  const messageText = t('web.notification.verification.inVerification.info', [
    email
  ]);
  const mobileMessage = (
    <Box align="center">
      <AText color="txt_color_3" size="l" align="center">
        {messageText}
      </AText>
    </Box>
  );

  return (
    <VerificationStatusNotification
      onClose={onClose}
      message={messageText}
      mobileMessage={mobileMessage}
    />
  );
};

export default PassportVerificationToast;
