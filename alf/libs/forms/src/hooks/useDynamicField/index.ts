import { useEffect } from 'react';
import {
  FieldPath,
  FieldValues,
  PathValue,
  useFormContext
} from 'react-hook-form';

type UseDynamicFieldProps<
  TFieldValues extends FieldValues,
  TPath extends FieldPath<TFieldValues>
> = {
  name: TPath;
  dynamicFieldData?: PathValue<TFieldValues, TPath>;
};

const useDynamicField = <
  TFieldValues extends FieldValues,
  TPath extends FieldPath<TFieldValues>
>({
  name,
  dynamicFieldData
}: UseDynamicFieldProps<TFieldValues, TPath>) => {
  const { setValue } = useFormContext<TFieldValues>();

  useEffect(() => {
    if (dynamicFieldData !== undefined) {
      setValue(name, dynamicFieldData);
    }
  }, [setValue, dynamicFieldData, name]);
};

export default useDynamicField;
