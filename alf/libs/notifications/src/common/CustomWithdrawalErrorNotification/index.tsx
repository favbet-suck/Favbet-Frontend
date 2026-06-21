import { useThemeComponents } from '@namespace/themes';

type CustomWithdrawalErrorNotificationProps = {
  notificationProps: {
    errorCode: string;
  };
  onClose: () => void;
};

const CustomWithdrawalErrorNotification = (
  props: CustomWithdrawalErrorNotificationProps
) => {
  const {
    CustomWithdrawalErrorNotification: PartnerCustomWithdrawalErrorNotification
  } = useThemeComponents();

  if (PartnerCustomWithdrawalErrorNotification) {
    return <PartnerCustomWithdrawalErrorNotification {...props} />;
  }

  return null;
};

export default CustomWithdrawalErrorNotification;
