import { Button, ButtonSize } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';
import { useGetThemeConfig } from '@namespace/themes';
import { useOpenChat } from '../../hooks/useOpenChat';

export const FixedChatButton = () => {
  const {
    styles: partnerStyles = {},
    sizes = {}
  }: {
    styles?: Record<string, unknown>;
    sizes?: Record<string, ButtonSize>;
  } = useGetThemeConfig('FixedChatButton');

  const { isDesktop } = useDeviceStore();
  const size = isDesktop ? sizes.desktop : sizes.mobile || 'xl';

  const { openChat } = useOpenChat();
  return (
    <Button
      styles={partnerStyles}
      onClick={openChat}
      intent="primary"
      iconOnly={true}
      actionType="color_support"
      size={size}
      iconLeft={<Icon name="icons/user_menu/person_feedback" />}
    />
  );
};
