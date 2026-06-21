import { Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

export const ChatButton = ({ onClick }: { onClick: () => void }) => {
  const { t } = useI18n();
  return (
    <Button
      actionType="color3"
      intent="quaternary"
      onClick={onClick}
      iconLeft={<Icon name="icons/user_menu/support" />}
    >
      {t('notifications.policychange.contactsupport')}
    </Button>
  );
};
