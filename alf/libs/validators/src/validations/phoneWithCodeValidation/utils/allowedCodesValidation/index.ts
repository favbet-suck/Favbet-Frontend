type TypeDisplayError = Error & {
  displayMessage?: string;
};

export const allowedCodesValidation = (
  allowedCodes: string[] = [],
  value: string,
  message: string = 'web.forgotpassword.phone.errorwrongcountry'
) => {
  if (allowedCodes.length && !allowedCodes.includes(value)) {
    const error: TypeDisplayError = new Error(message);

    error.displayMessage = message;

    throw error;
  }
};
