import { NotificationCenter as CoreNotificationCenter } from '@namespace/notification-center';
import { NOTIFICATION_ICON_BY_TYPE } from '../../../../constants/icons';

import styles from './index.module.css';

export const NotificationCenter = () => (
  <CoreNotificationCenter
    bellIconSrc="/images/notifications/bell.svg"
    counterIconSrc="/images/notifications/notification-new.svg"
    customIcons={NOTIFICATION_ICON_BY_TYPE}
    emptyData={{
      imgName: 'general/open_mail'
    }}
    criticalSettings={{
      withOverlay: false,
      hideDelay: 5000,
      classNames: {
        wrapperClass: styles.criticalNotificationWrapper
      }
    }}
    classNames={{
      listClassNames: {
        wrapperClass: styles.listWrapper,
        headerClass: styles.header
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
