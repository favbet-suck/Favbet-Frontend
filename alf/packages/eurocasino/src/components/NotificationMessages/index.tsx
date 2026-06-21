import { NotificationMessages as CoreNotificationMessages } from '@namespace/notification-center';

import styles from './index.module.css';

export const NotificationMessages = () => {
  return (
    <CoreNotificationMessages
      classNames={{
        filterButtonClassName: styles.filterButton,
        filterDropdownWrapperClassName: styles.filterWrapper,
        itemContainer: styles.messageContainer,
        itemContent: styles.messageContent,
        imageClassName: styles.emptyStateImage,
        emptyStateTextClass: styles.emptyStateText,
        emptyStateSubTextClass: styles.emptyStateSubText,
        emptyStateWrapperClass: styles.emptyStateWrapper,
        detailsButton: styles.detailsButton,
        wrapperClassName: styles.messagePageWrapper
      }}
      itemProps={{
        categoryIconSize: 's'
      }}
      imgName="general/open_mail"
      imgSize={120}
    />
  );
};
