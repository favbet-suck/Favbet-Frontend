import { Controller, useFormContext } from 'react-hook-form';

export const SelectController = (props) => {
  const methods = useFormContext();
  const { control } = methods;
  return <Controller control={control} {...props} />;
};
