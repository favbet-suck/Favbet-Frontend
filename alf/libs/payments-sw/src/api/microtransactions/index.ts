import { camelizeKeys } from 'humps';
import { isString } from 'lodash-es';
import { post, validateScheme } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';
import { cardVerificationResponseDataShema } from './schemas';
import {
  CardVerificationRequestBody,
  CardVerificationResponseData
} from './types';

export const cardVerification = (body: CardVerificationRequestBody) =>
  post<CardVerificationResponseData>({
    url: apiRoutes.cardVerification(),
    body
  }).then((data) => {
    validateScheme(cardVerificationResponseDataShema, data, {
      name: 'cardVerification'
    });
    const camelized = camelizeKeys<CardVerificationResponseData>(data);
    // We shouldn't camelize response
    // because we should send it to the payment system as we got it from the backend
    camelized.response = isString(data.response)
      ? data.response
      : { ...data.response };

    return {
      ...camelized,
      redirectMethod: camelized.redirectMethodNew || camelized.redirectMethod
    };
  });
