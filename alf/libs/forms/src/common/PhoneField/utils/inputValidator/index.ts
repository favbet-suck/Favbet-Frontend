type PhoneCode = {
  iso1Code: string;
  phoneCode: string;
};

type InputValidatorParams = {
  preventCodeChange: boolean;
  phoneCodes: PhoneCode[];
  defaultCountry: string;
};

export const inputValidator =
  ({ preventCodeChange, phoneCodes, defaultCountry }: InputValidatorParams) =>
  (number: string): boolean => {
    if (preventCodeChange) {
      const code = phoneCodes.find(
        (i) => i.iso1Code === defaultCountry
      )?.phoneCode;
      const numberWithDigitsOnly = number.replace(/\D/g, '');
      const isCodeNotChanged = code
        ? numberWithDigitsOnly.startsWith(code)
        : false;

      return isCodeNotChanged;
    }

    return true;
  };
