import { checkPhoneAdvanced } from '@alf/validators';
import { asyncAttempt } from '@namespace/helpers';
import { errorPredicates } from '../../../../hooks/usePhoneVerification';
import { withPlusPrefix } from '../../../../utils/phoneFormField';

type AsyncFunction<T, A extends unknown[]> = (...args: A) => Promise<T>;

type MakeHandleVerifyArgs = {
  watchPhone: { number: string };
  userPhoneNumber: string;
  enablePreSaveOnPureVerification: boolean;
  updatePhone: AsyncFunction<unknown, unknown[]>;
  isPhoneDuplicateError: (value: unknown) => boolean;
  onError: (errorKey?: string) => void;
  clearErrors: () => void;
  verify: (
    data: { phoneNumber: string },
    options?: { shouldSkipPhonecheck: boolean }
  ) => Promise<unknown>;
};

export const makeHandleVerify = async ({
  watchPhone,
  userPhoneNumber,
  enablePreSaveOnPureVerification,
  updatePhone,
  isPhoneDuplicateError,
  onError,
  clearErrors,
  verify
}: MakeHandleVerifyArgs) => {
  const validPhoneNumber = withPlusPrefix(watchPhone?.number);
  const isPhoneChanged = userPhoneNumber !== validPhoneNumber;

  const [, checkPhoneResponse] = await asyncAttempt(
    checkPhoneAdvanced,
    validPhoneNumber
  );

  const isNumberWrongFormatError = errorPredicates.isNumberWrongFormat({
    errorCode: checkPhoneResponse?.errorCode || ''
  });

  if (isNumberWrongFormatError) {
    onError('accountingmessages.accounting_error_02');
    throw checkPhoneResponse;
  }

  if (isPhoneChanged && enablePreSaveOnPureVerification) {
    const [updatePhoneError] = await asyncAttempt(
      updatePhone,
      validPhoneNumber
    );

    if (isPhoneDuplicateError(updatePhoneError)) {
      onError();

      return undefined;
    }
  }

  clearErrors();

  return verify(
    { phoneNumber: validPhoneNumber },
    { shouldSkipPhonecheck: true }
  );
};
