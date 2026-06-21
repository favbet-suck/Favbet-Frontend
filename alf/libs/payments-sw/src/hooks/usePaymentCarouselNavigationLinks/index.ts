import { useOtherSettings } from '@namespace/cms';

export const usePaymentCarouselNavigationLinks = () => {
  const { payments = {} } = useOtherSettings();
  const { paymentCarouselNavigationLinks = [] } = payments;
  return paymentCarouselNavigationLinks;
};
