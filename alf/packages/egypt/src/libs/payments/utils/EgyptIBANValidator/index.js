import { stubTrue } from 'lodash-es';
import { checkIban, createAsyncValidator } from '@alf/validators';

const PREFIX = 'EG';

export const EgyptIBANValidator = (shouldValidate = stubTrue) =>
  createAsyncValidator(async (value) => {
    if (shouldValidate(value)) {
      const normalizedValue = String(value).trim().toUpperCase();

      if (!normalizedValue.startsWith(PREFIX)) {
        return {
          error: true,
          errorCode: '1539'
        };
      }

      return await checkIban(value);
    }
    return {};
  });
