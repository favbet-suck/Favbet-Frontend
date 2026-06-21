import { useMemo } from 'react';
import { useReferenceStore } from '@namespace/common/src/store/reference';
import PhoneField from '../../common/PhoneField';
import { PhoneCode } from '../../types';

type RegPhoneFieldProps = {
  formProps: {
    defaultCountryCode?: string;
    phoneCodesFallback?: PhoneCode[];
    phoneCodes: PhoneCode[];
    [key: string]: unknown;
  };
  size?: 's' | 'm';
  infoMessage: string;
  name?: string;
  [key: string]: unknown;
};

const RegPhoneField = ({
  formProps,
  size = 'm',
  infoMessage,
  name = '',
  ...props
}: RegPhoneFieldProps) => {
  const {
    defaultCountryCode = '',
    phoneCodesFallback = [],
    phoneCodes: propPhoneCodes,
    ...restFormProps
  } = formProps || {};
  const referencePhoneCodes = useReferenceStore('phoneCodes');
  const phoneCodes = useMemo(
    () => propPhoneCodes ?? referencePhoneCodes ?? [],
    [propPhoneCodes, referencePhoneCodes]
  );

  return (
    <>
      <PhoneField
        phoneCodes={phoneCodes.length ? phoneCodes : phoneCodesFallback}
        defaultCountry={defaultCountryCode}
        size={size}
        name={name}
        isUseSearch={true}
        formProps={restFormProps}
        {...props}
      />
      {infoMessage}
    </>
  );
};

export default RegPhoneField;
