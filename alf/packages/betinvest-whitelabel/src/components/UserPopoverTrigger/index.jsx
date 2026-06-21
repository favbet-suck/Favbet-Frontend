import clsx from 'clsx';
import { Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const UserPopoverTrigger = ({ isShowVipIcon, isOpen }) => {
  const { isDesktop } = useDeviceStore();

  return (
    <Button
      size="l"
      iconOnly={true}
      actionType="color2"
      className={clsx(styles.trigger, {
        [styles.opened]: isOpen
      })}
      iconLeft={
        <Icon
          size="m"
          color="header_txt_2"
          data-role="user-logo-header"
          className={isShowVipIcon ? '' : styles.userIcon}
          name={`icons/user_menu/profile_${isDesktop ? 'desktop' : 'mobile'}`}
        />
      }
    />
  );
};
