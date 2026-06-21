import { ReactElement } from 'react';
import clsx from 'clsx';
import { Notification } from '@alf/uikit';
import { useIsNavMenuVisible } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import useBetSlipVisible from '../../hooks/useBetSlipVisible';

import styles from './index.module.css';

export { MobileMessage } from './MobileMessage/connector';

type VerificationStatusNotificationProps = {
  message: string | ReactElement;
  mobileMessage?: ReactElement;
  customClassName?: string;
  'data-role'?: string;
  onClose?: () => void;
};

const VerificationStatusNotification = ({
  mobileMessage,
  message,
  customClassName,
  ...props
}: VerificationStatusNotificationProps) => {
  const { isDesktop } = useDeviceStore();
  const isBetSlipVisible = useBetSlipVisible();
  const navMenuVisible = useIsNavMenuVisible();

  return (
    <Notification
      {...props}
      message={!isDesktop && mobileMessage ? mobileMessage : message}
      classNames={{ closeIconClassName: styles.closeIcon }}
      className={clsx([
        styles.general,
        !isDesktop && styles.mobileNotification,
        isBetSlipVisible && styles.withBetslip,
        navMenuVisible && styles.navMenuEnabled,
        customClassName
      ])}
    />
  );
};

export default VerificationStatusNotification;
