import { useThemeComponents } from '@namespace/themes';

type QuickDepositNotificationProps = Record<string, unknown>;

// FYI: only for ua13 partner for now
export const QuickDepositNotification = (
  props: QuickDepositNotificationProps
) => {
  const { QuickDepositNotification: PartnerQuickDepositNotification } =
    useThemeComponents();

  if (PartnerQuickDepositNotification) {
    return <PartnerQuickDepositNotification {...props} />;
  }

  return null;
};
