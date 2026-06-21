import { FC, useMemo } from 'react';
import { matchPath } from 'react-router';
import { useConfig, useOtherSettings } from '@namespace/cms';
import {
  getSessionStorageValue,
  removeParamsFromQuery,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { LocalizedRedirect, useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';

const goBackPathQuickDeposit = ['/:casinoType/show-game/:provider/:gameName/'];
const successfulDeposit = 'successful';

type DepositResultRedirectComponentProps = {
  id: string;
};

export const DepositResultRedirectComponent: FC<
  DepositResultRedirectComponentProps
> = ({ id }) => {
  const { config } = useConfig(id);
  const { depositStatus } = config;
  const { t } = useI18n();
  const { errorNotification, successNotification } = useNotifications();
  const { quickDepositNotificationOnGamePageConfig = {} } = useOtherSettings();
  const notificationMessage = t(`web.quick.dep.popup.${depositStatus}`);
  const { isShowQuickDepositNotification = false } =
    quickDepositNotificationOnGamePageConfig;

  const prevDepPath = getSessionStorageValue(
    SESSION_STORAGE_KEYS.PREV_PATHNAME,
    ''
  );
  const prevDepPathQuery = getSessionStorageValue(
    SESSION_STORAGE_KEYS.PREV_PAGE_BEFORE_DEPOSIT_QUERY,
    ''
  );

  const isGamePagePrevPath = useMemo(
    () =>
      goBackPathQuickDeposit.some((path) =>
        matchPath({ path, end: true }, prevDepPath)
      ),
    [prevDepPath]
  );

  const redirectPath = useMemo(() => {
    const isShouldQuickRedirectToGamePage =
      isShowQuickDepositNotification && isGamePagePrevPath;

    if (!isShouldQuickRedirectToGamePage) {
      return null;
    }

    const queryString =
      depositStatus === successfulDeposit
        ? removeParamsFromQuery(prevDepPathQuery, ['popup'])
        : prevDepPathQuery;

    return prevDepPath + queryString;
  }, [
    isShowQuickDepositNotification,
    isGamePagePrevPath,
    depositStatus,
    prevDepPath,
    prevDepPathQuery
  ]);

  if (redirectPath) {
    if (depositStatus === successfulDeposit) {
      successNotification(notificationMessage);
    } else {
      errorNotification(notificationMessage);
    }

    return <LocalizedRedirect to={redirectPath} />;
  }

  return null;
};
