import { useDeviceStore } from '@namespace/device';
import { NotificationCenter as CoreNotificationCenter } from '@namespace/notification-center';
import { NOTIFICATION_ICON_BY_TYPE } from '../../../../constants/icons';

import styles from './index.module.css';

export const NotificationCenter = () => {
  const { isMobile } = useDeviceStore();

  return (
    <CoreNotificationCenter
      bellIconSrc="/images/notifications/bell.svg"
      counterIconSrc="/images/notifications/notification-new.svg"
      customIcons={NOTIFICATION_ICON_BY_TYPE}
      isNeedNotificationCounter={true}
      emptyData={{
        imgName: 'general/open_mail',
        imgSize: isMobile ? '120px' : '60px'
      }}
      criticalSettings={{
        withOverlay: false,
        hideDelay: 5000,
        criticalButtonActionType: 'color3',
        criticalButtonIntent: 'secondary',
        classNames: {
          wrapperClass: styles.criticalNotificationWrapper,
          wrapperCriticalCloseClass: styles.wrapperCriticalCloseClass,
          wrapperCriticalTextClass: styles.wrapperCriticalTextClass,
          wrapperCriticalButtonClass: styles.wrapperCriticalButtonClass
        }
      }}
      classNames={{
        listClassNames: {
          wrapperClass: styles.listWrapper,
          listClassName: styles.listClassName,
          headerClass: styles.header,
          counterClass: styles.counterClass
        },
        iconClassNames: {
          iconWrapperClass: styles.iconWrapper,
          iconActiveClass: styles.iconActive
        },
        emptyClassNames: {
          containerClassName: styles.emptyContainer,
          textClassName: styles.emptyText,
          subTextClassName: styles.emptySubText
        },
        notificationClassNames: {
          wrapperClass: styles.notificationWrapper,
          iconClass: styles.notificationIcon,
          moreInfoClass: styles.moreInfo,
          iconCloseClass: styles.iconClose
        }
      }}
    />
  );
};
