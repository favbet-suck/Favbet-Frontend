import { ENDPOINTS } from '@namespace/endpoints';

export const apiRoutes = {
  getPayments: () => ENDPOINTS.PAYMENTS.GET_PAYMENTS,
  getBCConfig: () => ENDPOINTS.PAYMENTS.GET_BC_CONFIG
};
