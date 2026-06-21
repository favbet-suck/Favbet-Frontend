import { checkPhone } from '../../api';
import createAsync from '../../core/createAsync';
import getCheckPhoneError from '../phoneWithCodeValidation/utils/getCheckPhoneError';

type TypeValidationError = {
  error: true;
  errorCode: number;
};

type CheckPhoneResponse = Awaited<ReturnType<typeof checkPhone>>;

type Mapper = (value: { number?: string }) => string | undefined;

const phoneWithIsoCodeValidation = (
  mapper: Mapper = (v) => v?.number
): ReturnType<ReturnType<typeof createAsync>> =>
  createAsync(
    (value: {
      number?: string;
    }): Promise<TypeValidationError | CheckPhoneResponse> => {
      const number = mapper(value);

      if (!number) {
        return Promise.resolve({ error: true, errorCode: 1501 });
      }
      return checkPhone(number);
    },
    {
      errorParser: getCheckPhoneError
    }
  )();

export default phoneWithIsoCodeValidation;
