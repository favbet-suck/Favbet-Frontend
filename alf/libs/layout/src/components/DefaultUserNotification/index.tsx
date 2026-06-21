import { ReactElement, useContext, useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useStatuses } from '@namespace/account';
import {
  PageContext,
  SiteSettingsContext,
  useOtherSettings
} from '@namespace/cms';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import {
  useIsLoggedIn,
  useMainDocument,
  useUserStore
} from '@namespace/user/src/store';
import NotificationBanner from '../../common/NotificationBanner';
import { LAYOUT_TYPES } from '../Page/Layout/layoutMap';

const DefaultUserNotification = (): ReactElement => {
  const [isMounted, setIsMounted] = useState(false);
  const {
    page = {}
  }: {
    page?: {
      pageConfig?: {
        isHeaderVisible?: boolean;
        isFooterVisible?: boolean;
      };
      layout?: {
        type?: string;
      };
    };
  } = useContext(PageContext);
  const { pageConfig = {}, layout = {} } = page;
  const { isHeaderVisible = true, isFooterVisible = true } = pageConfig;
  const { type } = layout;
  const isCustomFooter =
    type === LAYOUT_TYPES.THREE_COLUMN_FULL_HD_SMALL_FOOTER;
  const { customNotification } = useNotifications();
  const { isDefaultUserNotificationEnabled = true } = useOtherSettings();
  const { isNeedSetupLimits } = useStatuses();
  const { isShowVerificationNotification = false } = useOtherSettings();

  const [settings]: [
    {
      defaultUserNotification?: {
        snippetId?: string;
        expires?: number;
        showIfDocumentsNoEmpty?: boolean;
      };
    }
  ] = useContext(SiteSettingsContext);
  const { defaultUserNotification } = settings;
  const {
    snippetId,
    expires,
    showIfDocumentsNoEmpty = false
  } = defaultUserNotification || {};

  const isLoggedIn = useIsLoggedIn();
  const isDefaultRegisteredUser = useUserStore('isDefaultRegisteredUser');
  const document = useMainDocument();
  const isEmptyDocument = isEmpty(document);

  const isDisplayDefaultUserNotification =
    isDefaultUserNotificationEnabled &&
    defaultUserNotification &&
    (isDefaultRegisteredUser ||
      (showIfDocumentsNoEmpty && isEmptyDocument && isLoggedIn)) &&
    isHeaderVisible &&
    (isFooterVisible || isCustomFooter);

  useEffect(() => {
    if (isShowVerificationNotification) {
      return;
    }

    if (
      (!isMounted &&
        isDisplayDefaultUserNotification &&
        !snippetId &&
        !isNeedSetupLimits) ||
      (isDisplayDefaultUserNotification && !snippetId && !isNeedSetupLimits)
    ) {
      customNotification({
        notificationType: NOTIFICATION_TYPES.UNVERIFIED_USER,
        timeout: null
      });
      setIsMounted(true);
    }
  }, [customNotification, isDisplayDefaultUserNotification, snippetId]);

  return (
    isDisplayDefaultUserNotification &&
    snippetId && <NotificationBanner snippetId={snippetId} expires={expires} />
  );
};

export default DefaultUserNotification;
