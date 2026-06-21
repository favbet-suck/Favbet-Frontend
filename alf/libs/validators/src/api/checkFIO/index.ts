import { camelizeKeys } from 'humps';
import { isEmpty, snakeCase } from 'lodash-es';
import {
  asyncAttempt,
  AsyncError,
  postAsUriParameters
} from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { ApiReturn } from '../types';

const FIO_KEYS = ['firstName', 'lastName', 'middleName'] as const;

type FIOKeys = (typeof FIO_KEYS)[number];
type KeyMap = Record<FIOKeys, string>;
type Response = {
  [key in FIOKeys]: {
    errorCode?: string;
    error?: string;
  };
};

const keyMap: KeyMap = Object.fromEntries(
  FIO_KEYS.map((key: FIOKeys) => [key, snakeCase(key)])
) as KeyMap;

export const checkFIO = async (
  value: string,
  key: FIOKeys,
  country: number | string
): ApiReturn => {
  const body = {
    [keyMap[key]]: value,
    country_id: country
  } as const;

  const [err, response] = await asyncAttempt<
    AsyncError,
    Response,
    [string, typeof body]
  >(postAsUriParameters, apiRoutes.checkFio, body);

  if (err) {
    return {
      error: true,
      errorCode: ''
    };
  }

  const camelizedResponse = camelizeKeys<Response>(response);

  const fieldResponse = camelizedResponse[key];

  if (!fieldResponse) {
    return { error: false, errorCode: '' };
  }

  const { error = '', errorCode = '' } = fieldResponse;

  return {
    error: error === 'yes' && !isEmpty(fieldResponse),
    errorCode: errorCode || ''
  };
};
