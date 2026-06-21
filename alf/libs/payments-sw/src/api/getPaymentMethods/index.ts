import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { postAsJson, validateScheme } from '@namespace/helpers';
import { getPaymentMethodsSchema } from './schemas';
import {
  GetPaymentMethodsResponse,
  GetPaymentMethodsResponseData
} from './types';

export const getPaymentMethods = () =>
  postAsJson<GetPaymentMethodsResponse>(
    ENDPOINTS.PAYMENTS.GET_PAYMENT_METHODS
  ).then((response) => {
    validateScheme(getPaymentMethodsSchema, response, {
      name: 'getPaymentMethods'
    });
    return camelizeKeys<GetPaymentMethodsResponseData>(response.data);
  });
