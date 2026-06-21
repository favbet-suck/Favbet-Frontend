import { useMemo } from 'react';
import { useGeneralRoutes } from '@namespace/cms';

export const useConfirmDocumentsRedirectUrl = () => {
  const { profilePage, verificationDocumentsFailure } = useGeneralRoutes();

  const { urlSuccess, urlFailure } = useMemo(() => {
    const { origin } = window.location;

    const failureUrl = `${origin}${verificationDocumentsFailure}`;
    const successUrl = `${origin}${profilePage}?isRedirectedAfterVerification=true`;

    return {
      urlFailure: failureUrl,
      urlSuccess: successUrl
    };
  }, [profilePage, verificationDocumentsFailure]);

  return { urlSuccess, urlFailure };
};
