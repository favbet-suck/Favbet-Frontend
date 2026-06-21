import { useCallback, useEffect, useState } from 'react';
import { useAddSearchParams, useSearchParams } from '@namespace/router';

export const REGISTRATION_TYPES = {
  email: 'email',
  phone: 'phone'
};

export const useRegistrationType = ({
  clearErrors,
  defaultType,
  isEnabled
}) => {
  const addSearchParams = useAddSearchParams();
  const { type } = useSearchParams();

  const [registrationType, setRegistrationType] = useState(
    type || defaultType || 'email'
  );

  useEffect(() => {
    if (isEnabled) {
      addSearchParams({ type: registrationType });
    }
  }, [registrationType, isEnabled, addSearchParams]);

  const onRegistrationTypeChange = useCallback(
    (value) => () => {
      clearErrors();
      setRegistrationType(value);
    },
    [clearErrors]
  );

  return {
    registrationType,
    onRegistrationTypeChange
  };
};
