import { isString } from 'lodash-es';
import { TIMEOUT_FOR_REJECT_REQUEST } from '../../constants';
import { getDeviceIdHeaderSetter } from '../../services/fingerprint';
import { defaultResponseHandler } from './responseHandlers';
import {
  FetchArgs,
  FetchArgsObject,
  RejectFunction,
  ResolveFunction,
  Response
} from './types';

type RequestHandler = (
  response: Response,
  resolve: ResolveFunction,
  reject: RejectFunction
) => void;

const prepareData = (data: unknown): string | FormData => {
  if (isString(data)) {
    return data;
  }

  return data instanceof FormData ? data : JSON.stringify(data);
};

export const makeFetch = async <T>(
  method: string,
  args: FetchArgs,
  handler: RequestHandler = defaultResponseHandler
): Promise<T> => {
  const argsIsObject = typeof args[0] === 'object';

  const customController =
    argsIsObject && 'customController' in (args[0] as FetchArgsObject)
      ? (args[0] as FetchArgsObject).customController
      : undefined;

  const controller = customController || new AbortController();
  const { signal } = controller;

  const setDeviceIdHeader = await getDeviceIdHeaderSetter();

  return new Promise((resolve, reject) => {
    // An example of how to add a custom request rejection timeout is in the file: libs/i18n/src/utils/utils.js
    const [
      url,
      body,
      headers = {
        'Content-Type': 'application/json'
      },
      credentials = 'include',
      mode = 'cors',
      timeout = TIMEOUT_FOR_REJECT_REQUEST
    ] = argsIsObject
      ? [
          (args[0] as FetchArgsObject).url,
          (args[0] as FetchArgsObject).body,
          (args[0] as FetchArgsObject).headers,
          (args[0] as FetchArgsObject).credentials,
          (args[0] as FetchArgsObject).mode,
          (args[0] as FetchArgsObject).timeout
        ]
      : args;

    const reqParams = {
      signal,
      method,
      body: prepareData(body),
      headers: setDeviceIdHeader(headers),
      mode: mode as RequestMode,
      ...(credentials ? { credentials } : {})
    };

    const fetchTimeout = setTimeout(() => {
      controller.abort();
    }, timeout);

    return fetch(url as string, reqParams)
      .then((response) => {
        if (response.status === 403 && response.headers.get('cf-mitigated')) {
          window.location.reload();
        }

        return response;
      })
      .then(async (response) => {
        clearTimeout(fetchTimeout);
        try {
          return await response.json();
        } catch {
          return response;
        }
      })
      .then((response) => handler(response, resolve as ResolveFunction, reject))
      .catch(reject);
    // TODO: uncomment when need to collect some data from rests to use as mocks
    // add url for needed api url to utils/collectData if not presented yet
    // .then((response) => {
    //   collectRestData(url, response, body?.method ? body?.method : null);
    //   return handler(response, resolve, reject);
    // })
    // .catch(reject);
  });
};
