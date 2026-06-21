import { Button } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { useWebInbox } from '../../hooks/useWebInbox';

export const FixedWebInboxButton = () => {
  const isLoggedIn = useIsLoggedIn();

  const openWebInbox = useWebInbox();

  if (!isLoggedIn) {
    return null;
  }

  return (
    <Button
      onClick={openWebInbox}
      intent="primary"
      iconOnly={true}
      actionType="color2"
      size="xl"
      iconLeft={<Icon name="icons/user_menu/bell" />}
    />
  );
};
