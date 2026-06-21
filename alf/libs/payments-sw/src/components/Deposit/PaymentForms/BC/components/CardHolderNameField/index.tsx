import { FC, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import { InputField } from '@namespace/forms';

type CardHolderNameFieldProps = {
  name: string;
  shouldValidateOnOpen?: boolean;
};
type CardHolderNameFieldComp = FC<CardHolderNameFieldProps>;

export const CardHolderNameField: CardHolderNameFieldComp = ({
  name,
  shouldValidateOnOpen,
  ...props
}) => {
  const { trigger } = useFormContext();
  useEffect(() => {
    if (shouldValidateOnOpen) {
      trigger(name);
    }
  }, [trigger, name, shouldValidateOnOpen]);

  return <InputField name={name} {...props} />;
};
