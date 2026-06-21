import { useCallback } from 'react';
import { useConfirmDocuments } from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useHistory } from '@namespace/router';

export const useVerificationSubmit = () => {
  const { push } = useHistory();
  const { kycaidVerification, additionalInformationRequired } =
    useGeneralRoutes();

  const urlSuccess = `${origin}${additionalInformationRequired}`;
  const urlFailure = `${origin}${additionalInformationRequired}`;

  const { fetchMakePhotoFormUrl } = useConfirmDocuments({
    urlSuccess,
    urlFailure,
    shouldFetchOptions: true
  });

  const onMakePhotoVerifying = useCallback(() => {
    fetchMakePhotoFormUrl().then((url) => {
      if (url) {
        push(`${kycaidVerification}?kycaidUrl=${url}`);
      }
    });
  }, [fetchMakePhotoFormUrl, kycaidVerification, push]);

  const onSubmit = useCallback(
    ({ method }) => {
      if (method === 'photo') {
        return onMakePhotoVerifying();
      }
      return null;
    },
    [onMakePhotoVerifying]
  );

  return onSubmit;
};
