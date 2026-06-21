import { useEffect, useMemo, useState } from 'react';
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';

const useDirty = <TFieldValues extends FieldValues>(
  defaultValues: TFieldValues,
  fieldsList: FieldPath<TFieldValues>[] = []
) => {
  const { watch } = useFormContext<TFieldValues>();
  const [isDirty, setIsDirty] = useState(false);
  const formFields: Partial<TFieldValues> = {};
  useMemo(() => {
    for (const fieldName of Object.keys(
      defaultValues
    ) as FieldPath<TFieldValues>[]) {
      if (fieldsList.includes(fieldName)) {
        formFields[fieldName] = watch(fieldName);
      }
    }
  }, [formFields, watch]);

  useEffect(() => {
    setIsDirty(false);
    const isChanged = Object.keys(formFields).find(
      (fieldName) => formFields[fieldName] !== defaultValues[fieldName]
    );

    if (isChanged) {
      setIsDirty(true);
    }
  }, [formFields, setIsDirty]);

  return isDirty;
};

export default useDirty;
