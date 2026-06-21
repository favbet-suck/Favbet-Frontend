import { useI18n } from '@namespace/i18n';
import VerificationStatusNotification from '../VerificationStatusNotification';

type DocumentsUploadedToastProps = {
  onClose: () => void;
};

const DocumentsUploadedToast = ({ onClose }: DocumentsUploadedToastProps) => {
  const { t } = useI18n();
  const messageText = t('web.verification.success.toast');

  return (
    <VerificationStatusNotification onClose={onClose} message={messageText} />
  );
};

export default DocumentsUploadedToast;
