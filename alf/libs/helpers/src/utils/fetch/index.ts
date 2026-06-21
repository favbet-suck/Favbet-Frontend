import { uniqueId } from 'lodash-es';
import { ENDPOINTS } from '@namespace/endpoints';
import formatAsUriParameters from '../formatAsUriParameters';
import { fetchInCorsMode } from './fetchInCorsMode';
import { makeFetch } from './makeFetch';
import {
  bettorrentResponseHandler,
  ihubResponseHandler,
  standardResponseHandler
} from './responseHandlers';
import { FetchArgs } from './types';

export const getAsJson = <T>(...args: FetchArgs) =>
  fetchInCorsMode<T>('get', args);
export const postAsJson = <T>(...args: FetchArgs) =>
  fetchInCorsMode<T>('post', args);

export const get = <T>(...args: FetchArgs) => makeFetch<T>('get', args);
export const post = <T>(...args: FetchArgs) => makeFetch<T>('post', args);
export const del = <T>(...args: FetchArgs) => makeFetch<T>('delete', args);
export const standartPost = <T>(...args: FetchArgs) =>
  makeFetch<T>('post', args, standardResponseHandler);

export const postRPC = <T>(...args: FetchArgs) => {
  const [method, params, ...rest] = args;

  return makeFetch<T>('post', [
    ENDPOINTS.SPORTS.LINEOUT.RPC,
    {
      jsonrpc: '2.0',
      id: Number(uniqueId()),
      method,
      params
    },
    ...rest
  ]);
};

export const ihubPost = <T>(...args: FetchArgs) =>
  makeFetch<T>('post', args, ihubResponseHandler);

export const ihubGet = <T>(...args: FetchArgs) =>
  makeFetch<T>('get', args, ihubResponseHandler);

export const bettorrentPost = <T>(...args: FetchArgs) =>
  makeFetch<T>('post', args, bettorrentResponseHandler);

// Adding extra argument isWithBraces
// ---stackoverflow---
// When the target server uses a weak typed language like PHP or RoR,
// then you need to suffix the parameter name with braces [] in order to trigger
// the language to return an array of values instead of a single value.
export const postAsUriParameters = <T>(
  url: string,
  body = {} as Record<string | number | symbol, unknown>,
  isWithBraces = false,
  isAccountStatuses?: boolean,
  reCaptchaData = {} as Record<string | number | symbol, unknown> | undefined
) =>
  makeFetch<T>('post', [
    url,
    formatAsUriParameters(body, isWithBraces, isAccountStatuses),
    {
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      ...(reCaptchaData?.headers ?? {})
    },
    'include',
    (reCaptchaData?.mode as RequestMode) || undefined
  ]);
