import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import VerificationStatusNotification from '../VerificationStatusNotification';

type AdditionalInfoOtherVerificationToast = {
  onClose: () => void;
};

const AdditionalInfoOtherVerificationToast = ({
  onClose
}: AdditionalInfoOtherVerificationToast) => {
  const { t } = useI18n();
  const email = useUserStore('email');
  const { DocumentVerificationNotification } = useThemeComponents();
  const messageText = email
    ? t('web.notification.verification.additionalDocsOther.info', [email])
    : t('web.notification.verification.additionaldocsother.noemail.info');
  const mobileMessage = (
    <AText color="txt_color_3" size="l" align="center">
      {messageText}
    </AText>
  );

  if (DocumentVerificationNotification) {
    return <DocumentVerificationNotification onClose={onClose} />;
  }

  return (
    <VerificationStatusNotification
      onClose={onClose}
      message={messageText}
      mobileMessage={mobileMessage}
    />
  );
};

export default AdditionalInfoOtherVerificationToast;
