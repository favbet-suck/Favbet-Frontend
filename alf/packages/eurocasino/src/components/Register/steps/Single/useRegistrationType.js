import { useCallback, useEffect, useState } from 'react';
import { useAddSearchParams, useSearchParams } from '@namespace/router';

export const REGISTRATION_TYPES = {
  email: 'email',
  phone: 'phone'
};

export const useRegistrationType = ({
  clearErrors,
  clearForm,
  defaultType,
  isEnabled,
  setShowExistingForm,
  useUrl = false
}) => {
  const addSearchParams = useAddSearchParams();

  const { type } = useSearchParams();

  const [registrationType, setRegistrationType] = useState(
    (useUrl && type) || defaultType || 'email'
  );

  useEffect(() => {
    if (isEnabled && useUrl) {
      addSearchParams({ type: registrationType });
    }
  }, [registrationType, isEnabled, useUrl, addSearchParams]);

  const onRegistrationTypeChange = useCallback(
    (value) => () => {
      clearErrors();
      setRegistrationType(value);
      setShowExistingForm?.(false);
      clearForm();
    },
    [clearErrors, setShowExistingForm, clearForm]
  );

  return {
    registrationType,
    onRegistrationTypeChange
  };
};
