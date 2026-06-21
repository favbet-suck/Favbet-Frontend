import { useThemeComponents } from '@namespace/themes';

type DepositOnGameLaunchNotificationProps = Record<string, unknown>;

// FYI: only for ua13 partner for now
export const DepositOnGameLaunchNotification = (
  props: DepositOnGameLaunchNotificationProps
) => {
  const {
    DepositOnGameLaunchNotification: PartnerDepositBeforeGameLaunchNotification
  } = useThemeComponents();

  if (PartnerDepositBeforeGameLaunchNotification) {
    return <PartnerDepositBeforeGameLaunchNotification {...props} />;
  }

  return null;
};
