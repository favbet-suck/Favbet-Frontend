import { camelizeKeys } from 'humps';
import { isUndefined, mapValues, omitBy } from 'lodash-es';
import { ENDPOINTS } from '@namespace/endpoints';
import {
  get,
  pathToUrl,
  post,
  urlWithParams,
  validateScheme
} from '@namespace/helpers';
import { PAYMENTS_COMMON_REQ_PARAMS } from '../constants';
import {
  addTokenResponseDataShema,
  getTokenResponseDataShema,
  updateTokenResponseDataShema
} from './shemas';
import {
  AddTokenParams,
  AddTokenResponseData,
  GetTokensParams,
  GetTokensResponseData,
  UpdateTokenParams,
  UpdateTokenResponseData
} from './types';

type AddTokenOptions = {
  params: AddTokenParams;
  isNodePayments: boolean;
  extPaySysVersion: string;
};

const { NODE_GET_TOKENS, GET_TOKENS, NODE_ADD_TOKEN, ADD_TOKEN } =
  ENDPOINTS.PAYMENTS;

export const getTokens = (params: GetTokensParams, isNodePayments = false) => {
  const baseUrl = isNodePayments ? NODE_GET_TOKENS : GET_TOKENS;

  const promise = isNodePayments
    ? get<GetTokensResponseData>({
        url: urlWithParams(
          baseUrl,
          mapValues(omitBy(params, isUndefined), String)
        )
      })
    : post<GetTokensResponseData>({
        url: baseUrl,
        body: params,
        ...PAYMENTS_COMMON_REQ_PARAMS
      });

  return promise.then((data) => {
    validateScheme(getTokenResponseDataShema, data, {
      name: 'getTokens'
    });

    return camelizeKeys<GetTokensResponseData>(data);
  });
};

export const addToken = ({
  params,
  isNodePayments,
  extPaySysVersion
}: AddTokenOptions) => {
  const url = isNodePayments
    ? NODE_ADD_TOKEN
    : pathToUrl(ADD_TOKEN, {
        version: extPaySysVersion
      });

  return post<AddTokenResponseData>({
    url,
    body: params,
    ...PAYMENTS_COMMON_REQ_PARAMS
  }).then((data) => {
    validateScheme(addTokenResponseDataShema, data, {
      name: 'addToken'
    });

    return camelizeKeys<AddTokenResponseData>(data);
  });
};

export const updateToken = (params: UpdateTokenParams) => {
  return post<UpdateTokenResponseData>({
    url: ENDPOINTS.PAYMENTS.UPDATE_TOKEN,
    body: params,
    ...PAYMENTS_COMMON_REQ_PARAMS
  }).then((data) => {
    validateScheme(updateTokenResponseDataShema, data, {
      name: 'updateToken'
    });

    return camelizeKeys<UpdateTokenResponseData>(data);
  });
};
