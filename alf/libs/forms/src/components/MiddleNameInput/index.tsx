import { ComponentProps } from 'react';
import { useFormContext } from 'react-hook-form';
import NameFieldInput from '../NameFieldInput';
import { isMiddleName } from './utils';

const MiddleNameInput = (props: ComponentProps<typeof NameFieldInput>) => {
  const { watch } = useFormContext();
  const chosenCountry = watch('country');

  if (isMiddleName(chosenCountry)) {
    return <NameFieldInput {...props} />;
  }
  return null;
};

export default MiddleNameInput;
