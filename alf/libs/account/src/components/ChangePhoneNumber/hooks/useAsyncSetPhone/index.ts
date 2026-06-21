import { useEffect } from 'react';
import { isEqual } from 'lodash-es';
import { phoneFormField } from '../../../../utils/phoneFormField';

type PhoneCode = {
  phoneCode: string;
  code: string;
};

type PhoneValue = {
  number: string;
  code?: string;
  isoCode?: string;
};

type UseAsyncSetPhoneParams = {
  isPasswordSkipped: boolean;
  phoneCodes: PhoneCode[];
  currentPhoneCode?: string;
  setValue: (field: string, value: unknown) => void;
  watchPhone?: PhoneValue;
};

export const useAsyncSetPhone = ({
  isPasswordSkipped,
  phoneCodes,
  currentPhoneCode,
  setValue,
  watchPhone
}: UseAsyncSetPhoneParams) => {
  useEffect(() => {
    if (!isPasswordSkipped) {
      return;
    }

    const formFieldPhone = phoneFormField(phoneCodes, currentPhoneCode);

    if (watchPhone && !isEqual(watchPhone, formFieldPhone)) {
      setValue('phone', formFieldPhone);
    }
  }, [phoneCodes.length]);
};
