import { useEffect } from 'react';

export const usePaymentMethodHandler = ({
  paymentMethods,
  paymentMethod,
  setValue,
  defaultPaymentMethod
}) => {
  const handlePaymentMethodChange = (method) => {
    setValue('paymentMethod', method);
  };

  useEffect(() => {
    if (paymentMethods && paymentMethods.length > 0 && paymentMethod) {
      const methodExists = paymentMethods.some(
        (method) => method.type.toLowerCase() === paymentMethod.toLowerCase()
      );

      handlePaymentMethodChange(
        methodExists ? paymentMethod : defaultPaymentMethod
      );
    }
  }, [paymentMethods, paymentMethod, setValue, defaultPaymentMethod]);

  return {
    handlePaymentMethodChange
  };
};
