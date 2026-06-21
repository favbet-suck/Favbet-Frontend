import { camelizeKeys } from 'humps';
import { isEmpty } from 'lodash-es';
import { ApiFieldResponse } from '@alf/validators/src/api/types';
import { postAsUriParameters } from '@namespace/helpers';
import apiRoutes from './apiRoutes';

type ValidationResult = {
  error: boolean;
  errorCode?: string;
  value?: string;
};

export const checkDocument = (
  documentTypeId: string | number,
  documentNumber: string
) =>
  postAsUriParameters<{ document_number: ApiFieldResponse }>(
    apiRoutes.checkDoc,
    {
      document_type_id: documentTypeId,
      document_number: documentNumber
    }
  ).then((response) => {
    const {
      document_number: { error = '', error_code: errorCode = '' }
    } = response;
    return {
      error: error === 'yes' && !isEmpty(response.document_number),
      errorCode: errorCode || ''
    };
  });

export const checkDate = (date: string) =>
  postAsUriParameters<{ dt: ApiFieldResponse }>(apiRoutes.checkDate, {
    dt: date
  })
    .then(camelizeKeys)
    .then((response: { dt?: ApiFieldResponse }) => {
      const { dt = {} } = response || {};
      const { error = '', errorCode = '' } = dt;
      return {
        error: error === 'yes' && !isEmpty(response.dt),
        errorCode: errorCode || ''
      };
    });

export const checkPersonalCode = ({
  pin,
  nationality,
  pinType
}: {
  pin: string;
  nationality: string;
  pinType: string | number;
}) =>
  postAsUriParameters<{ pin: ApiFieldResponse }>(apiRoutes.checkPersonalCode, {
    pin,
    nationality,
    pin_type: pinType
  })
    .then(camelizeKeys)
    .then((response: { pin?: ApiFieldResponse }) => {
      const { pin: pinData } = response || {};

      if (!pinData) {
        return { error: false };
      }
      const { error = '', errorCode = '' } = pinData;
      return {
        error: error === 'yes' && !isEmpty(pinData),
        errorCode
      };
    });

export const checkCity = (city: string): Promise<ValidationResult> =>
  postAsUriParameters<{ city: ApiFieldResponse }>(apiRoutes.checkCity, { city })
    .then(camelizeKeys)
    .then((response: { city?: ApiFieldResponse }) => {
      const { city: cityData } = response || {};

      if (!cityData) {
        return { error: false };
      }
      const { error = '', errorCode = '', value = '' } = cityData;
      return {
        error: error === 'yes' && !isEmpty(cityData),
        errorCode,
        value
      };
    });

export const checkAddress = (adress: string) =>
  postAsUriParameters<{ adress: ApiFieldResponse }>(apiRoutes.checkAddress, {
    adress
  })
    .then(camelizeKeys)
    .then((response: { adress?: ApiFieldResponse }) => {
      const { adress: address } = response || {};
      if (!address) {
        return { error: false };
      }
      const { error = '', errorCode = '', value = '' } = address;
      return {
        error: error === 'yes' && !isEmpty(address),
        errorCode,
        value
      };
    });

export const checkZip = (zip: string) =>
  postAsUriParameters<{ zip: ApiFieldResponse }>(apiRoutes.checkZip, { zip })
    .then(camelizeKeys)
    .then((response: { zip?: ApiFieldResponse }) => {
      const { zip: zipData } = response || {};

      if (!zipData) {
        return { error: false };
      }
      const { error = '', errorCode = '', value = '' } = zipData;
      return {
        error: error === 'yes' && !isEmpty(zipData),
        errorCode,
        value
      };
    });

export const checkEmail = (email: string) =>
  postAsUriParameters<{ email: ApiFieldResponse }>(apiRoutes.checkEmail, {
    email
  })
    .then(camelizeKeys)
    .then((response: { email?: ApiFieldResponse }) => {
      const { email: responseEmail = {} } = response || {};
      const { error = '', errorCode = '' } = responseEmail;
      return {
        error: error === 'yes' && !isEmpty(response.email),
        errorCode: errorCode || ''
      };
    });

export const checkInn = (inn: string) =>
  postAsUriParameters<{ inn: ApiFieldResponse }>(apiRoutes.checkInn, { inn })
    .then(camelizeKeys)
    .then((response: { inn?: ApiFieldResponse }) => {
      const { inn: responseInn = {} } = response || {};
      const { error = '', errorCode = '' } = responseInn;
      return {
        error: error === 'yes' && !isEmpty(response.inn),
        errorCode: errorCode.includes('accounting_error')
          ? errorCode.replace('accounting_error_', '')
          : errorCode || ''
      };
    });
