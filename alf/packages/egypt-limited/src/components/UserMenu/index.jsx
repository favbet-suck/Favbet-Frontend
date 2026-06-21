import { useGeneralRoutes, useIsPageForLoggedUser } from '@namespace/cms';
import { UserMenu as UserMenuCore } from '@namespace/layout';

import styles from './index.module.css';

export const UserMenu = (props) => {
  const isPrivatePage = useIsPageForLoggedUser();
  const { lobby } = useGeneralRoutes();
  const logoutRedirectUrl = isPrivatePage ? lobby : undefined;

  return (
    <UserMenuCore
      {...props}
      logoutRedirectUrl={logoutRedirectUrl}
      showDropdownIcon={false}
      customExpandedClassName={styles.expanded}
      customCopyTextClassName={styles.copyText}
      showCurrency={false}
      showRightBalanceColumn={false}
    />
  );
};
