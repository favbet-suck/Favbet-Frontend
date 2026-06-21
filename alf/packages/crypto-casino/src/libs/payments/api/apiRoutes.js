export const apiRoutes = {
  getRecentCurrencies: () =>
    '/service/ext_pay_sys/v1/payments/recent_currencies',
  getRecentHistory: () => '/service/ext_pay_sys/v1/payments/recent_history',
  getPaymentsConfig: () => '/service/payments/v2/service-list',
  getDepositAddress: () => '/service/payments/v1/deposit/address',
  getOnRampAllowance: () =>
    '/service/payments/v2/crypto-currencies/ramp-on/allowance',
  getOffRampAllowance: () =>
    '/service/payments/v2/crypto-currencies/ramp-off/allowance',
  getCurrencyQuote: () => '/service/payments/v2/crypto-currencies/conversion'
};
