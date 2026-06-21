export const STORE_PROPS = {
  PAYMENT_SERVICES: 'paymentServices',
  ACTIVE_SERVICE_ID: 'activeServiceId',
  ACTIVE_PAYMENT_METHOD: 'activePaymentMethod',
  ACTIVE_PAYMENT_TYPE: 'activePaymentType',
  IS_PAYMENT_SERVICES_LOADED: 'isPaymentServicesLoaded',
  USER_TOKENS: 'userTokens',
  RESULT_DEPOSIT_DATA: 'resultDepositData',
  RECOMMENDED_DEPOSIT_AMOUNT: 'recommendedDepositAmount',
  MONEYBOX_BALANCE: 'moneyboxBalance',
  CRYPTO_LIMITS: 'cryptoLimits',
  IS_SERVICE_ALLOWED: 'isServiceAllowed',
  IS_FIRST_DEPOSIT_DONE: 'isFirstDepositDone',
  FIAT_LIMITS: 'fiatLimits',
  APPLE_PAY_SCRIPT_INJECTION_STATUS: 'applePayScriptInjectionStatus',
  ACTIVE_PAYMENT_METHOD_ID: 'activePaymentMethodId',
  PAYMENT_METHODS: 'paymentMethods',
  IS_PAYMENT_METHODS_LOADED: 'isPaymentMethodsLoaded'
} as const;

export const APPLE_PAY_SCRIPT_INJECTION_STATUSES = {
  IDLE: 'idle',
  INJECTING: 'injecting',
  INJECTED: 'injected',
  FAILED: 'failed'
} as const;
