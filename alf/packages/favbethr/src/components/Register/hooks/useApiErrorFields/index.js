import { useCallback, useEffect, useState } from 'react';

export const useApiErrorFields = (errorFields = []) => {
  const [apiErrorFields, setApiErrorFields] = useState([]);

  const updateApiErrorFields = useCallback((fields) => {
    const fieldNames = fields.map((field) => field.key);
    setApiErrorFields(fieldNames);
  }, []);

  const clearAllErrorFields = useCallback(() => {
    setApiErrorFields([]);
  }, []);

  useEffect(() => {
    updateApiErrorFields(errorFields);
  }, [errorFields, updateApiErrorFields]);

  return {
    apiErrorFields,
    clearAllErrorFields
  };
};
