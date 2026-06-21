import { PAYMENT_TYPES } from '../../../../constants';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { PaymentMethodId } from '../../../../types/paymentMethodId';
import { getKeyByServiceId } from '../../../../utils/getKeyByServiceId';
import { getFormByPaymentMethod } from '../getFormByPaymentMethod';
import { getFormByService } from '../getFormByService';

type GetDepositFormParams = {
  isPaymentMethodMode: boolean;
  activePaymentType: string | null;
  activePaymentMethodId: PaymentMethodId | null;
  activeServiceId: number | null;
};

export const getDepositForm = ({
  isPaymentMethodMode,
  activePaymentType,
  activePaymentMethodId,
  activeServiceId
}: GetDepositFormParams): DepositPaymentForm | null => {
  if (activePaymentType !== PAYMENT_TYPES.DEPOSIT) {
    return null;
  }

  if (isPaymentMethodMode) {
    return getFormByPaymentMethod(activePaymentMethodId);
  }

  const keyByServiceId = getKeyByServiceId(activeServiceId ?? undefined);
  return getFormByService(keyByServiceId);
};
