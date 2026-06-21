import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { NotificationMessages as CoreNotificationMessages } from '@namespace/notification-center';
import { NOTIFICATION_ICON_BY_TYPE } from '../../constants/icons';
import { EmptyStateLink } from './EmptyStateLink';

import styles from './index.module.css';

export const NotificationMessages = () => {
  const { t } = useI18n();
  const { lobby } = useGeneralRoutes();

  return (
    <CoreNotificationMessages
      imgName="general/open_mail"
      imgSize={120}
      classNames={{
        wrapperClassName: styles.wrapper,
        containerClassName: styles.container,
        filterDropdownWrapperClassName: styles.filterDropdownWrapper,
        filterClassName: styles.filterClassName,
        emptyContainer: styles.emptyContainer,
        textClassName: styles.textClassName,
        emptyStateContainer: styles.emptyStateContainer
      }}
      itemProps={{
        iconSize: 's',
        categoryIconSize: 'm',
        icon: 'icons/general/nav/right',
        iconColor: 'po_txt_color_1',
        customIcons: NOTIFICATION_ICON_BY_TYPE,
        classNames: {
          itemContainer: styles.itemContainer,
          itemContent: styles.itemContent,
          mobileDate: styles.mobileDate,
          read: styles.read,
          detailsButton: styles.detailsButton,
          mainInfo: styles.mainInfo,
          titleContainer: styles.titleContainer,
          desktopDate: styles.desktopDate
        }
      }}
      emptySettings={{
        Link: EmptyStateLink,
        linkText: t('web.personaloffice.messages.nomessages.button'),
        linkPath: lobby
      }}
    />
  );
};
