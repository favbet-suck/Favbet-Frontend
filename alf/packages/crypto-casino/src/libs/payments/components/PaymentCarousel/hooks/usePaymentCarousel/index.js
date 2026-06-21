import { useCallback, useEffect, useMemo } from 'react';
import {
  paymentsActions,
  STORE_PROPS,
  useGetPaymentService,
  useGetPaymentSystemsByType,
  usePaymentsStore
} from '@namespace/payments-sw';
import { useSortCurrenciesByWalletsSettings } from '../../../../hooks/useSortCurrenciesByWalletsSettings';

const { SET_ACTIVE_SERVICE } = paymentsActions;
const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

export const usePaymentCarousel = () => {
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const { serviceId: selectedPaymentMethodId } =
    useGetPaymentService(activePaymentType);
  const slidesData = useGetPaymentSystemsByType();

  const sortedSlides = useSortCurrenciesByWalletsSettings(
    slidesData,
    'currencyCode'
  );

  const onSelect = useCallback((newServiceId) => {
    SET_ACTIVE_SERVICE(newServiceId);
  }, []);

  const selectedSlide = useMemo(
    () =>
      sortedSlides.find(
        ({ serviceId }) => serviceId === selectedPaymentMethodId
      ),
    [sortedSlides, selectedPaymentMethodId]
  );

  const onSlideSelect = useCallback(
    ({ index }) => {
      onSelect(sortedSlides[index].serviceId);
    },
    [sortedSlides, onSelect]
  );

  useEffect(() => {
    if (!selectedSlide?.serviceId && sortedSlides.length) {
      onSelect(sortedSlides[0].serviceId);
    }
  }, [selectedSlide, selectedPaymentMethodId, sortedSlides, onSelect]);

  return {
    slidesData: sortedSlides,
    selectedSlide,
    selectedPaymentMethodId,
    onSlideSelect
  };
};
