import { PaymentMethods } from '../../api/getPaymentMethods/types';
import { CMSPaymentMethodsDescription } from '../../types/CMSPaymentMethodsDescription';
import { PaymentMethod } from '../../types/paymentMethod';
import {
  DepositPaymentMethodId,
  PaymentMethodId,
  WithdrawalPaymentMethodId
} from '../../types/paymentMethodId';

type NormalizedSection<
  Id extends PaymentMethodId,
  T extends 'deposit' | 'withdraw'
> = {
  ids: Id[];
  data: Record<Id, PaymentMethod<T> & { paymentMethodId: Id }>;
};

export type NormalizedPaymentMethods = {
  deposit: NormalizedSection<DepositPaymentMethodId, 'deposit'>;
  withdraw: NormalizedSection<WithdrawalPaymentMethodId, 'withdraw'>;
};

function mergeWithDescription<
  Id extends PaymentMethodId,
  T extends 'deposit' | 'withdraw',
  Data extends { min?: number; max?: number }
>(
  paymentMethodId: Id,
  data: Data,
  paymentMethodsDescription: CMSPaymentMethodsDescription,
  _type: T,
  currency: string
): PaymentMethod<T> & { paymentMethodId: Id } {
  const { min: minLimit = 0, max: maxLimit = 0 } = data;
  const limits = {
    min: Number(minLimit),
    max: Number(maxLimit)
  };

  const result = {
    ...paymentMethodsDescription?.[paymentMethodId],
    ...data,
    paymentMethodId,
    limits,
    currency
  };

  return result as unknown as PaymentMethod<T> & { paymentMethodId: Id };
}

export const normalizePaymentMethods = (
  { deposit = [], withdrawal = [] }: PaymentMethods,
  paymentMethodsDescription: CMSPaymentMethodsDescription = {},
  currency: string
): NormalizedPaymentMethods => {
  const availablePaymentMethodIds = Object.keys(
    paymentMethodsDescription
  ) as PaymentMethodId[];

  const filteredDeposit = deposit.filter(({ paymentMethodId }) =>
    availablePaymentMethodIds.includes(paymentMethodId)
  );

  const filteredWithdrawal = withdrawal.filter(({ paymentMethodId }) =>
    availablePaymentMethodIds.includes(paymentMethodId)
  );

  return {
    deposit: {
      ids: filteredDeposit.map(({ paymentMethodId }) => paymentMethodId),
      data: filteredDeposit.reduce(
        (acc, method) => {
          const { paymentMethodId } = method;
          acc[paymentMethodId] = mergeWithDescription(
            paymentMethodId,
            method,
            paymentMethodsDescription,
            'deposit',
            currency
          );
          return acc;
        },
        {} as NormalizedPaymentMethods['deposit']['data']
      )
    },
    withdraw: {
      ids: filteredWithdrawal.map(({ paymentMethodId }) => paymentMethodId),
      data: filteredWithdrawal.reduce(
        (acc, method) => {
          const { paymentMethodId } = method;
          acc[paymentMethodId] = mergeWithDescription(
            paymentMethodId,
            method,
            paymentMethodsDescription,
            'withdraw',
            currency
          );
          return acc;
        },
        {} as NormalizedPaymentMethods['withdraw']['data']
      )
    }
  };
};
