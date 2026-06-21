import {
  UserMenu as UserMenuCore,
  type UserMenuProps
} from '@namespace/layout';

export const UserMenu = (props: UserMenuProps) => (
  <UserMenuCore {...props} showDropdownIcon={false} />
);
