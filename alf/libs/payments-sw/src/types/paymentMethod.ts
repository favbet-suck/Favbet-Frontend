import {
  DepositPaymentMethod,
  WithdrawPaymentMethod
} from '../api/getPaymentMethods/types';
import { CMSPaymentMethod } from './CMSPaymentMethodsDescription';
import { PaymentType } from './common';

type PaymentMethodFields = {
  limits: { min: number; max: number };
  currency: string;
};

export type PaymentMethod<T extends PaymentType | null> = T extends 'deposit'
  ? DepositPaymentMethod & CMSPaymentMethod & PaymentMethodFields
  : WithdrawPaymentMethod & CMSPaymentMethod & PaymentMethodFields;
