import { useDeviceStore } from '@namespace/device';
import { NotificationCenter as CoreNotificationCenter } from '@namespace/notification-center';

import styles from './index.module.css';

export const NotificationCenter = () => {
  const { isDesktop } = useDeviceStore();

  return (
    <CoreNotificationCenter
      className={styles.emptyStateWrapper}
      classNames={{
        listClassNames: {
          wrapperClass: styles.wrapper,
          headerClass: styles.header
        },
        emptyClassNames: {
          containerClassName: styles.emptyState,
          textClassName: styles.text,
          subTextClassName: styles.subtext,
          imageClassName: styles.emptyStateImage
        },
        iconClassNames: {
          iconWrapperClass: styles.icon,
          bellIconCounterClass: styles.iconCounter
        },
        notificationClassNames: {
          wrapperClass: styles.notificationWrapper,
          iconCloseClass: styles.messageCloseIcon,
          moreInfoClass: styles.messageMoreInfo
        }
      }}
      criticalSettings={{
        withOverlay: true,
        hideDelay: 0,
        classNames: {
          wrapperClass: styles.criticalMessageWrapper,
          textClass: styles.criticalMessageText,
          closeClass: styles.criticalMessageClose
        },
        buttonType: 'secondary',
        buttonColor: 'color3'
      }}
      bellIconSize={isDesktop ? 'xl' : 'l'}
      bellIconCounterSize="xs"
      headerBreed="B"
      isNeedNotificationCounter={true}
      emptyData={{
        imgName: 'general/open_mail'
      }}
    />
  );
};
