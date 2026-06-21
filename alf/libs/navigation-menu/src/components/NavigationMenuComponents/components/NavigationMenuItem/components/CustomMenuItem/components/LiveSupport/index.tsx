import { useOpenChat, useSupport } from '@namespace/chats';
import { MenuItem } from '../../../../../../../../common/MenuItem';
import {
  type CustomMenuItemComponentProps,
  type CustomNavigationMenuItem
} from '../../../../../../../../types';

export const LiveSupport = ({
  item,
  classNames,
  isMenuCollapsed,
  onClick
}: CustomMenuItemComponentProps<CustomNavigationMenuItem>) => {
  const { chatName } = useSupport();
  const { openChat } = useOpenChat(chatName);

  return (
    <MenuItem
      item={item}
      onClick={(currentItem, e) => {
        openChat();
        onClick?.(currentItem, e);
      }}
      classNames={classNames?.item}
      isMenuCollapsed={isMenuCollapsed}
    />
  );
};
