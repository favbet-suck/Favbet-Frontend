import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

type Options = {
  skip?: boolean;
};

const useHandleDependsOnFieldChange = (
  name: string,
  dependedFieldName: string,
  { skip }: Options = {}
) => {
  const { watch, setValue, clearErrors } = useFormContext();
  const fieldValue = name && watch(name);

  useEffect(() => {
    if (skip) {
      return;
    }

    if (fieldValue) {
      clearErrors(dependedFieldName);
      setValue(dependedFieldName, '');
    }
  }, [setValue, dependedFieldName, fieldValue, name, clearErrors, skip]);
};

export default useHandleDependsOnFieldChange;
