import { isEmpty } from 'ramda';
import { FirstDepositInfoMessage } from '../../../../common/FirstDepositInfoMessage';
import { PAYMENT_TYPES } from '../../../../constants';
import { PaymentMethodId } from '../../../../types/paymentMethodId';
import { PaymentService } from '../../../../types/paymentService';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { getKeyByServiceId } from '../../../../utils/getKeyByServiceId';
import { NormalizedPaymentMethods } from '../../../../utils/normalizePaymentMethods';
import { getFormByPaymentMethod } from '../getFormByPaymentMethod';
import { getFormByService } from '../getFormByService';

type GetWithdrawFormParams = {
  isPaymentMethodMode: boolean;
  activePaymentType: string | null;
  activePaymentMethodId: PaymentMethodId | null;
  activeServiceId: number | null;
  paymentMethods?: NormalizedPaymentMethods;
  paymentsServices?: PaymentService<'withdraw'>[];
  isNeedFirstDepositMessage?: boolean;
};

export const getWithdrawForm = ({
  isPaymentMethodMode,
  activePaymentType,
  activePaymentMethodId,
  activeServiceId,
  paymentMethods,
  paymentsServices = [],
  isNeedFirstDepositMessage = false
}: GetWithdrawFormParams):
  | WithdrawPaymentForm
  | typeof FirstDepositInfoMessage
  | null => {
  if (activePaymentType !== PAYMENT_TYPES.WITHDRAW) {
    return null;
  }

  if (isPaymentMethodMode) {
    const form = getFormByPaymentMethod(activePaymentMethodId);
    if (paymentMethods && !isEmpty(paymentMethods) && form) {
      return form;
    }
    if (isNeedFirstDepositMessage) {
      return FirstDepositInfoMessage;
    }
    return null;
  }

  const keyByServiceId = getKeyByServiceId(activeServiceId ?? undefined);
  const form = getFormByService(keyByServiceId);
  if (!isEmpty(paymentsServices) && form) {
    return form;
  }
  if (isNeedFirstDepositMessage) {
    return FirstDepositInfoMessage;
  }
  return null;
};
