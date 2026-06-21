import { camelizeKeys } from 'humps';
import { getAsJson, post } from '@namespace/helpers';
import { PAYMENTS_COMMON_REQ_PARAMS } from '@namespace/payments-sw';
import { apiRoutes } from './apiRoutes';

export const getRecentCurrencies = () =>
  post({
    url: apiRoutes.getRecentCurrencies(),
    body: {},
    mode: 'cors'
  }).then(camelizeKeys);

export const getRecentHistory = (body) =>
  post({
    url: apiRoutes.getRecentHistory(),
    body,
    mode: 'cors'
  }).then(camelizeKeys);

export const getPaymentsConfig = () =>
  getAsJson(apiRoutes.getPaymentsConfig()).then(({ data }) =>
    camelizeKeys(data)
  );

export const getDepositAddress = (body, customController) =>
  post({
    url: apiRoutes.getDepositAddress(),
    body,
    customController,
    ...PAYMENTS_COMMON_REQ_PARAMS
  }).then(camelizeKeys);

export const getOnRampAllowance = () =>
  getAsJson(apiRoutes.getOnRampAllowance()).then(({ data }) =>
    camelizeKeys(data)
  );

export const getOffRampAllowance = () =>
  getAsJson(apiRoutes.getOffRampAllowance()).then(({ data }) =>
    camelizeKeys(data)
  );

export const getCurrencyQuote = (body) =>
  post({
    url: apiRoutes.getCurrencyQuote(),
    body,
    ...PAYMENTS_COMMON_REQ_PARAMS
  }).then(({ data }) => camelizeKeys(data));
