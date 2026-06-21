import { useCallback, useEffect } from 'react';
import { RegisterOptions, useFormContext } from 'react-hook-form';
import { fioValidator } from '@alf/validators';
import { useUserStore } from '@namespace/user/src/store';
import InputField from '../../common/InputField';

type NameFieldInputProps = {
  name: string;
  countryFieldName?: string;
  rules?: RegisterOptions;
  [key: string]: unknown;
};

const NameFieldInput = ({
  name,
  countryFieldName = 'country',
  rules = {},
  ...props
}: NameFieldInputProps) => {
  const { watch, trigger, getValues } = useFormContext();
  const country = watch(countryFieldName);
  const countryId = useUserStore('countryId');

  const validate = useCallback(async () => {
    await trigger([name]);
  }, [trigger, name]);

  useEffect(() => {
    const value = getValues()[name];
    if (value) {
      validate();
    }
  }, [country, getValues, name, validate]);

  return (
    <InputField
      name={name}
      // @ts-expect-error TODO: need to update types in validators to match RegisterOptions or consider making type assertion
      rules={{ ...rules, ...fioValidator(name, countryId) }}
      {...props}
    />
  );
};

export default NameFieldInput;
