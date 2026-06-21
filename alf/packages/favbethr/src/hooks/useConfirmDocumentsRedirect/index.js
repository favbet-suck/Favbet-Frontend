import { useEffect, useMemo } from 'react';
import { useStatuses } from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { urlWithParams } from '@namespace/helpers';
import { useNavigate, useSearchParams } from '@namespace/router';

export const useConfirmDocumentsRedirect = () => {
  const { isRedirectedFromKycaid } = useSearchParams();
  const { deposit, profileDocuments } = useGeneralRoutes();
  const navigate = useNavigate();

  const {
    isNotVerified,
    isPassportVerifiedByRisk,
    isPassportInVerification,
    isAdditionalInformationRequired
  } = useStatuses();

  const urlSuccess = useMemo(
    () =>
      urlWithParams(window.location.href, {
        isRedirectedFromKycaid: true
      }),
    []
  );

  useEffect(() => {
    if (isRedirectedFromKycaid) {
      if (isPassportVerifiedByRisk) {
        navigate(deposit);
      }

      if (
        isPassportInVerification ||
        isAdditionalInformationRequired ||
        isNotVerified
      ) {
        navigate(profileDocuments);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { urlSuccess };
};
