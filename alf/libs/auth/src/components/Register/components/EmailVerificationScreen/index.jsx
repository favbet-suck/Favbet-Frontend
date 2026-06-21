import { SuccessTextComponent } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

const EmailVerificationScreen = () => {
  const { t } = useI18n();
  return <SuccessTextComponent text={t('register.sendEmail.success')} />;
};

export default EmailVerificationScreen;
