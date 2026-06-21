import { useLoginSuccessRedirectLink } from '@namespace/user';
import { useRegisterSuccessRedirectLink } from '../useRegisterSuccessRedirectLink';

type GetParams = {
  isRegistration: boolean;
};

export const useAfterLoginPage = () => {
  const successLoginRedirectLink = useLoginSuccessRedirectLink();
  const successRegisterRedirectLink = useRegisterSuccessRedirectLink();

  return {
    get: ({ isRegistration }: GetParams): string =>
      isRegistration ? successRegisterRedirectLink : successLoginRedirectLink
  };
};
