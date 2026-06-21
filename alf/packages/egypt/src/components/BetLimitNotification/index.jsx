import { ConfirmPopup } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

export const BetLimitNotification = ({
  onClose,
  errorData,
  handleLinkToClick,
  notificationRef
}) => {
  const { t } = useI18n();
  const { errorTextTranslationKey, linkTextTranslationKey } = errorData;
  return (
    <ConfirmPopup
      onClose={onClose}
      message={t(errorTextTranslationKey)}
      onAccept={handleLinkToClick}
      acceptLabel={t(linkTextTranslationKey)}
      onDecline={onClose}
      contentRef={notificationRef}
    />
  );
};
