import { useCallback, useMemo } from 'react';
import {
  paymentsActions,
  STORE_PROPS,
  useGetPaymentSystemsByType,
  usePaymentsStore
} from '../../store';
import { PaymentMethodId } from '../../types/paymentMethodId';
import { useGetPaymentMethodsByType } from '../useGetPaymentMethodsByType';
import { usePaymentMode } from '../usePaymentMode';
import { createPaymentMethodOption } from './utils/createPaymentMethodOption';
import { createPaymentServiceOption } from './createPaymentServiceOption';

const { ACTIVE_SERVICE_ID, ACTIVE_PAYMENT_TYPE, ACTIVE_PAYMENT_METHOD_ID } =
  STORE_PROPS;

const { SET_ACTIVE_SERVICE, SET_ACTIVE_PAYMENT_METHOD } = paymentsActions;

export const usePaymentOptionsCarousel = () => {
  const paymentsServices = useGetPaymentSystemsByType();
  const paymentMethods = useGetPaymentMethodsByType();
  const { isPaymentMethodMode } = usePaymentMode();
  const { activeServiceId, activePaymentType, activePaymentMethodId } =
    usePaymentsStore([
      ACTIVE_SERVICE_ID,
      ACTIVE_PAYMENT_TYPE,
      ACTIVE_PAYMENT_METHOD_ID
    ]);

  const paymentOptions = useMemo(() => {
    if (isPaymentMethodMode) {
      return paymentMethods.map(createPaymentMethodOption);
    }

    return paymentsServices.map(
      createPaymentServiceOption(activePaymentType as string)
    );
  }, [
    activePaymentType,
    isPaymentMethodMode,
    paymentMethods,
    paymentsServices
  ]);

  const onPaymentServiceSelect = useCallback((id: number) => {
    SET_ACTIVE_SERVICE(id);
  }, []);

  const onPamentMethodSelect = useCallback(
    (paymentMethodId: PaymentMethodId) => {
      const { tokenServiceId = null } =
        paymentMethods.find(
          (item) => item.paymentMethodId === paymentMethodId
        ) ?? {};

      SET_ACTIVE_PAYMENT_METHOD({
        paymentMethodId,
        tokenServiceId
      });
    },
    [paymentMethods]
  );

  const onSelect = useCallback(
    (id: string | number | PaymentMethodId) => {
      if (isPaymentMethodMode) {
        onPamentMethodSelect(id as PaymentMethodId);
      } else {
        onPaymentServiceSelect(id as number);
      }
    },
    [isPaymentMethodMode, onPamentMethodSelect, onPaymentServiceSelect]
  );

  const selectedPaymentOptionId = useMemo(
    () => (isPaymentMethodMode ? activePaymentMethodId : activeServiceId),
    [activePaymentMethodId, activeServiceId, isPaymentMethodMode]
  );

  return {
    paymentOptions,
    selectedPaymentOptionId,
    onSelect
  };
};
