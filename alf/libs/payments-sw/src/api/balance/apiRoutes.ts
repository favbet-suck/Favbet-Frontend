import { ENDPOINTS } from '@namespace/endpoints';
import { pathToUrl } from '@namespace/helpers';

type IApiRoutesParams = {
  isNodePayments?: boolean;
  userId?: number;
  version?: string;
};

export const apiRoutes = {
  deposit: ({ isNodePayments, userId, version = 'v1' }: IApiRoutesParams) =>
    isNodePayments
      ? pathToUrl(ENDPOINTS.PAYMENTS.DEPOSIT_NODE, { version })
      : pathToUrl(ENDPOINTS.PAYMENTS.DEPOSIT_ACCOUNTING, { userId }),

  withdraw: ({ isNodePayments, userId, version = 'v1' }: IApiRoutesParams) =>
    isNodePayments
      ? pathToUrl(ENDPOINTS.PAYMENTS.WITHDRAW_NODE, { version })
      : pathToUrl(ENDPOINTS.PAYMENTS.WITHDRAW_ACCOUNTING, { userId })
};
