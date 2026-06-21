import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { NotificationMessages as CoreNotifications } from '@namespace/notification-center';
import { NOTIFICATION_ICON_BY_TYPE } from '../../constants/icons';
import { EmptyStateLink } from './EmptyStateLink';

import styles from './index.module.css';

export const Notifications = () => {
  const { t } = useI18n();
  const { lobby } = useGeneralRoutes();

  return (
    <CoreNotifications
      imgName="general/open_mail"
      imgSize={120}
      classNames={{
        wrapperClassName: styles.wrapper,
        containerClassName: styles.container,
        filterDropdownWrapperClassName: styles.filterDropdownWrapper
      }}
      itemProps={{
        iconSize: 's',
        categoryIconSize: 'm',
        iconColor: 'po_txt_color_1',
        customIcons: NOTIFICATION_ICON_BY_TYPE,
        classNames: {
          itemContainer: styles.itemContainer,
          read: styles.read,
          detailsButton: styles.detailsButton,
          mainInfo: styles.mainInfo,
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
