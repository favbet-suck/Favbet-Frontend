const PHONE_NUMBER_DUPLICATE_ERROR = 'phone_is_in_use_by_other_user';

type Error = {
  reason?: string | { rest_time?: number };
};

export const errorPredicates = {
  isNumberDuplicateError: (input: string | Error): boolean => {
    const value = typeof input === 'string' ? input : input?.reason;
    return value === PHONE_NUMBER_DUPLICATE_ERROR;
  },
  isVerificationLockedError: ({ reason }: Error): boolean =>
    typeof reason === 'object' && reason !== null && 'rest_time' in reason,
  isNumberWrongFormat: ({ errorCode }: { errorCode: string }) =>
    errorCode === 'pds_1509' || errorCode === 'pds_1832'
};
