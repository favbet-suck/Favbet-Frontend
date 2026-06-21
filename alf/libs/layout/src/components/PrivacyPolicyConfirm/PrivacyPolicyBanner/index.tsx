import { ModalDialog } from '@alf/uikit';
import { SupportChat } from '@namespace/chats';
import { useI18n } from '@namespace/i18n';
import SnippetContent from '../SnippetContent';
import { ChatButton } from './ChatButton';

import styles from './index.module.css';

type PrivacyPolicyBannerProps = {
  onAccept: () => void;
  onClose: () => void;
  currentPolicyContentId: string;
  policyBannerTitle: string;
  isShowCustomChat?: boolean;
};

const PrivacyPolicyBanner = ({
  onAccept,
  onClose,
  currentPolicyContentId,
  policyBannerTitle,
  isShowCustomChat = false
}: PrivacyPolicyBannerProps) => {
  const { t } = useI18n();
  const handleSupport = () => {
    if (typeof window.ShowSupport === 'function') {
      window.ShowSupport();
    } else {
      console.warn('ShowSupport is not available');
    }
  };

  return (
    <ModalDialog
      acceptTitle={t('notifications.policychange.accept')}
      onCancel={onClose}
      onAccept={onAccept}
      intentAccept="primary"
      actionTypeAccept="color1"
      intentCancel="secondary"
      actionTypeCancel="color1"
      title={t('notifications.policychange.title')}
      classNames={{
        contentClass: styles.contentClassOverlay,
        wrapperClass: styles.wrapperClassOverlay
      }}
      modalDialogContentClassName={styles.modalDialogContent}
      customButton={
        isShowCustomChat ? (
          <SupportChat
            ChatButton={({ toggleChat }) => <ChatButton onClick={toggleChat} />}
          />
        ) : (
          <ChatButton onClick={handleSupport} />
        )
      }
    >
      <SnippetContent
        privacyPolicyBannerTitle={policyBannerTitle}
        privacyPolicyId={currentPolicyContentId}
      />
    </ModalDialog>
  );
};

export default PrivacyPolicyBanner;
