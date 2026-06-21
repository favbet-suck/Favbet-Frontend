import { useCallback, useEffect, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { useAddSearchParams, useSearchParams } from '@namespace/router';

type UseLoginTypeParams = {
  clearErrors: () => void;
};

const LoginTypes = {
  email: 'email',
  phone: 'phone'
} as const;

type LoginType = keyof typeof LoginTypes;

export const useLoginType = ({ clearErrors }: UseLoginTypeParams) => {
  const addSearchParams = useAddSearchParams();
  const { loginWithPhoneNumber, isLastLoginMethodRemembered = false } =
    useOtherSettings();
  const { type } = useSearchParams();
  const defaultLoginType = loginWithPhoneNumber?.defaultLoginType
    ? loginWithPhoneNumber.defaultLoginType
    : LoginTypes.email;

  const rememberedLoginType = isLastLoginMethodRemembered
    ? getLocalStorageValue(LOCAL_STORAGE_KEYS.LAST_LOGIN_METHOD_TYPE, '')
    : undefined;

  const [loginType, setLoginType] = useState<LoginType>(
    type || rememberedLoginType || defaultLoginType
  );

  useEffect(() => {
    if (loginWithPhoneNumber?.isEnabled) {
      addSearchParams({ type: loginType });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loginType]);

  const onLoginTypeChange = useCallback(
    (value: LoginType) => () => {
      clearErrors();
      setLoginType(value);
    },
    [clearErrors]
  );

  return {
    loginType,
    onLoginTypeChange
  };
};
