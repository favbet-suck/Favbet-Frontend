import { useCallback, useRef, useState } from 'react';
import { Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useIsNavMenuVisible } from '@namespace/common';
import { LocalizedLink } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useShowQuickDeposit } from '@namespace/user';

import styles from './index.module.css';

const User = () => {
  const navMenuVisible = useIsNavMenuVisible();
  const [isOpen, setIsOpen] = useState(false);
  const userButtonRef = useRef(null);
  const isShowBurgerMenu = !navMenuVisible;
  const { push } = useHistory();
  const { wallets } = useGeneralRoutes();
  const { isShowQuickDeposit, toggleQuickDeposit } = useShowQuickDeposit();
  const { profilePage } = useGeneralRoutes();

  const onToggle = useCallback(() => {
    logAction(LOG_ACTIONS.MY_ACCOUNT_HEADER_CLICK);

    if (isShowBurgerMenu) {
      return setIsOpen(!isOpen);
    }

    if (isShowQuickDeposit) {
      return toggleQuickDeposit();
    }

    return push(wallets);
  }, [
    isOpen,
    isShowBurgerMenu,
    isShowQuickDeposit,
    push,
    toggleQuickDeposit,
    wallets
  ]);

  return (
    <Box
      data-role="c-user"
      align="center"
      left="s"
      className={styles.userWrapper}
      onClick={onToggle}
      ref={userButtonRef}
    >
      <Button
        actionType="color2"
        iconOnly={true}
        iconLeft={<Icon name="icons/general/user" size="m" />}
        intent="primary"
        padding="s"
        className={styles.userIcon}
        component={LocalizedLink}
        to={profilePage}
      />
    </Box>
  );
};

export default User;
