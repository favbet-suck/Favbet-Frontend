import { useCallback, useMemo } from 'react';
import { useSearchParams as useSearchParamsDom } from 'react-router';
import { useOtherSettings } from '@namespace/cms';
import { useSearchParams } from '@namespace/router';
import { AUTH_METHODS, DEFAULT_AUTH_METHOD } from '../../constants/auth';

export const useAuthMethod = () => {
  const { registration = {}, loginWithPhoneNumber } = useOtherSettings();
  const { defaultRegistrationType = DEFAULT_AUTH_METHOD } = registration;

  const { tab = AUTH_METHODS[defaultRegistrationType] } = useSearchParams();

  const [searchParams, setSearchParams] = useSearchParamsDom();

  const handleTabIndexChange = useCallback(
    (index) => {
      if (tab !== index) {
        searchParams.set('tab', index);

        setSearchParams(searchParams, { replace: true });
      }
    },
    [tab, searchParams]
  );

  const tabIndex = useMemo(() => {
    const newInitialTabIndex = Number(tab);

    const isValidNumber = !Number.isNaN(newInitialTabIndex);
    const isInRange = Object.values(AUTH_METHODS).includes(newInitialTabIndex);

    if (isValidNumber && isInRange) {
      return newInitialTabIndex;
    }

    return AUTH_METHODS[DEFAULT_AUTH_METHOD];
  }, [tab]);

  return {
    tabIndex,
    isEnabled: loginWithPhoneNumber?.isEnabled,
    isEmail: tabIndex === AUTH_METHODS.email,
    isPhone: tabIndex === AUTH_METHODS.phone,
    handleTabIndexChange
  };
};
