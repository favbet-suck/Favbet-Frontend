import { camelizeKeys } from 'humps';
import { post, validateScheme } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';
import { getPaymentsResponseDataSchema } from './shemas';
import { GetPaymentsResponse, GetPaymentsResponseData } from './types';

export const getPayments = () =>
  post<GetPaymentsResponseData>({
    url: apiRoutes.getPayments(),
    body: {},
    mode: 'cors'
  }).then((res) => {
    validateScheme(getPaymentsResponseDataSchema, res, {
      name: 'getPayments'
    });
    return camelizeKeys<GetPaymentsResponse>(res.data);
  });

// checks either pankeeper enabled for current user or not
export const getBCConfig = () =>
  post<{ response: boolean }>({
    url: apiRoutes.getBCConfig(),
    body: {},
    mode: 'cors'
  }).then(({ response }) => camelizeKeys(response));
