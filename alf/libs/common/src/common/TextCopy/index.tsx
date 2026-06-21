import { ComponentProps, ReactElement } from 'react';
import { TextCopy as TextCopyBase } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';

type TextCopyProps = ComponentProps<typeof TextCopyBase>;

export const TextCopy = (props: TextCopyProps): ReactElement => {
  const { t } = useI18n();
  const { infoNotification } = useNotifications();

  return <TextCopyBase t={t} infoNotification={infoNotification} {...props} />;
};
