import { ReactNode, useRef } from 'react';
import { ATextBreedProps } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useIsCritAllowedOnCurrentPage } from '../../hooks';
import { useCriticalNotification } from '../../hooks/useCriticalNotification';
import { usePopupsNotification } from '../../hooks/usePopupsNotification';
import { useNotificationCenterStore } from '../../store';
import { CriticalNotificationSettings } from '../../types/criticalNotificationSettings';
import { BellNotificationIcon } from '../BellNotificationIcon';
import { NotificationsList } from '../NotificationsList';

type NotificationCenterProps = {
  bellIconSrc?: string;
  bellIconSize?: string;
  bellIconCounterSize?: string;
  emptyData?: {
    image?: ReactNode;
    imgName: string;
  };
  counterIconSrc?: string;
  criticalSettings?: CriticalNotificationSettings;
  className?: string;
  classNames?: Record<string, Record<string, string>>;
  customIcons?: Record<string, string>;
  isNeedNotificationCounter?: boolean;
  headerBreed?: ATextBreedProps;
};

const NotificationCenterBare = ({
  bellIconSrc,
  bellIconSize,
  bellIconCounterSize,
  emptyData,
  counterIconSrc,
  criticalSettings,
  className,
  classNames,
  customIcons,
  isNeedNotificationCounter = false,
  headerBreed
}: NotificationCenterProps) => {
  const { isNotificationsListOpened, criticalNotifications } =
    useNotificationCenterStore([
      'isNotificationsListOpened',
      'criticalNotifications'
    ]);
  useCriticalNotification(criticalSettings);
  usePopupsNotification();

  const bellRef = useRef<HTMLElement>(null);
  const hasCriticals = criticalNotifications.length > 0;
  const isCritsAllowed = useIsCritAllowedOnCurrentPage();

  const { iconClassNames, ...rest } = classNames || {};

  return (
    <>
      <BellNotificationIcon
        active={isNotificationsListOpened}
        bellIconSrc={bellIconSrc}
        bellIconSize={bellIconSize}
        bellIconCounterSize={bellIconCounterSize}
        counterIconSrc={counterIconSrc}
        classNames={iconClassNames}
        ref={bellRef}
      />
      {isNotificationsListOpened && (!hasCriticals || !isCritsAllowed) && (
        <NotificationsList
          className={className}
          classNames={rest}
          bellRef={bellRef}
          emptyData={emptyData}
          customIcons={customIcons}
          isNeedNotificationCounter={isNeedNotificationCounter}
          headerBreed={headerBreed}
        />
      )}
    </>
  );
};

export const NotificationCenter = (props: NotificationCenterProps) => {
  const { isNotificationCenterEnabled = false } = useOtherSettings();

  if (!isNotificationCenterEnabled) {
    return null;
  }

  return <NotificationCenterBare {...props} />;
};
