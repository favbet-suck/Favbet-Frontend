import { ReactElement } from 'react';
import { Notification } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

type SessionDurationToastProps = {
  notificationProps: {
    message: string | ReactElement;
  };
  onClose: () => void;
};

const SessionDurationToast = ({
  onClose,
  notificationProps
}: SessionDurationToastProps) => {
  const { message } = notificationProps;
  const { t } = useI18n();

  return (
    <Notification
      onClose={onClose}
      message={message}
      onClick={onClose}
      buttonLabel={t('notifications.button.ok')}
    />
  );
};

export default SessionDurationToast;
