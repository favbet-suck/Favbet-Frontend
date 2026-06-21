import { camelizeKeys } from 'humps';
import { isEmpty } from 'lodash-es';
import { postAsUriParameters } from '@namespace/helpers';
import apiRoutes from './apiRoutes';

type IbanFieldResponse = {
  error?: string;
  errorCode?: string;
};

type CamelizedIbanResponse = {
  iban: IbanFieldResponse;
};

type ValidationResult = {
  error: boolean;
  errorCode: string;
};

export const checkIban = async (iban: string): Promise<ValidationResult> => {
  const result = await postAsUriParameters(apiRoutes.checkIban, {
    iban
  });

  const camelized = camelizeKeys(result) as CamelizedIbanResponse;

  return createError(camelized);
};

const createError = (camelized: CamelizedIbanResponse): ValidationResult => {
  const {
    iban: { error = '', errorCode = '' }
  } = camelized;

  return {
    error: error === 'yes' && !isEmpty(camelized.iban),
    errorCode: errorCode || ''
  };
};
