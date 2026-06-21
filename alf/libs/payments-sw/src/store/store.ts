import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { Token } from '../api/tokens/types';
import { ApplePayScriptInjectionStatus } from '../types/applePay';
import { PaymentType, ResultDepositData } from '../types/common';
import { CryptoLimits } from '../types/cryptoLimits';
import { MoneyboxBalance } from '../types/moneybox';
import { PaymentMethodId } from '../types/paymentMethodId';
import { NormalizedPaymentMethods } from '../utils/normalizePaymentMethods';
import { NormalizedPaymentServices } from '../utils/normalizePaymentServices';
import { APPLE_PAY_SCRIPT_INJECTION_STATUSES, STORE_PROPS } from './constants';

export interface PaymentsState {
  [STORE_PROPS.PAYMENT_SERVICES]: NormalizedPaymentServices;
  [STORE_PROPS.ACTIVE_SERVICE_ID]: number | null;
  [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: PaymentType | null;
  [STORE_PROPS.IS_PAYMENT_SERVICES_LOADED]: boolean;
  [STORE_PROPS.USER_TOKENS]: Token[];
  [STORE_PROPS.RESULT_DEPOSIT_DATA]: ResultDepositData;
  [STORE_PROPS.MONEYBOX_BALANCE]: MoneyboxBalance[];
  [STORE_PROPS.RECOMMENDED_DEPOSIT_AMOUNT]: number | null;
  [STORE_PROPS.CRYPTO_LIMITS]: CryptoLimits | null;
  [STORE_PROPS.IS_SERVICE_ALLOWED]: {
    isAllowed: boolean;
    isLoaded: boolean;
  };
  [STORE_PROPS.IS_FIRST_DEPOSIT_DONE]: boolean;
  [STORE_PROPS.APPLE_PAY_SCRIPT_INJECTION_STATUS]: ApplePayScriptInjectionStatus;
  [STORE_PROPS.ACTIVE_PAYMENT_METHOD_ID]: PaymentMethodId | null;
  [STORE_PROPS.PAYMENT_METHODS]: NormalizedPaymentMethods;
  [STORE_PROPS.IS_PAYMENT_METHODS_LOADED]: boolean;
}

export const initialState: PaymentsState = {
  [STORE_PROPS.PAYMENT_SERVICES]: {} as NormalizedPaymentServices,
  [STORE_PROPS.ACTIVE_SERVICE_ID]: null,
  [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: null,
  [STORE_PROPS.IS_PAYMENT_SERVICES_LOADED]: false,
  [STORE_PROPS.USER_TOKENS]: [],
  [STORE_PROPS.RESULT_DEPOSIT_DATA]: null,
  [STORE_PROPS.MONEYBOX_BALANCE]: [],
  [STORE_PROPS.RECOMMENDED_DEPOSIT_AMOUNT]: null,
  [STORE_PROPS.CRYPTO_LIMITS]: null,
  [STORE_PROPS.IS_SERVICE_ALLOWED]: {
    isAllowed: false,
    isLoaded: false
  },
  [STORE_PROPS.IS_FIRST_DEPOSIT_DONE]: false,
  [STORE_PROPS.APPLE_PAY_SCRIPT_INJECTION_STATUS]:
    APPLE_PAY_SCRIPT_INJECTION_STATUSES.IDLE,
  [STORE_PROPS.ACTIVE_PAYMENT_METHOD_ID]: null,
  [STORE_PROPS.PAYMENT_METHODS]: {} as NormalizedPaymentMethods,
  [STORE_PROPS.IS_PAYMENT_METHODS_LOADED]: false
};

export const usePaymentsStore = createHookStore<PaymentsState>(
  STORE_NAMES.PAYMENTS,
  initialState
);
