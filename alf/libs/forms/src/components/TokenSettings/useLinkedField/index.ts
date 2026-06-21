import { useFormContext } from 'react-hook-form';

type LinkedField = {
  enableWatchingLinkedField?: boolean;
  fieldName?: string;
};

export const useLinkedField = (linkedField: LinkedField = {}) => {
  const { enableWatchingLinkedField = false, fieldName = '' } = linkedField;
  const { watch, resetField, trigger } = useFormContext();

  const resetFieldToDefault = () => {
    if (fieldName) {
      resetField(fieldName);
      trigger(fieldName);
    }
  };

  const currentValue =
    enableWatchingLinkedField && fieldName ? watch(fieldName) : '';

  return {
    currentValue,
    resetField: resetFieldToDefault
  };
};
