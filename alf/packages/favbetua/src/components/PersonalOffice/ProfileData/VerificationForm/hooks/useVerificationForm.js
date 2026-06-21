import { useCallback, useMemo } from 'react';
import { useConfirmDocuments } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useUserSettings } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { urlWithParams } from '@namespace/helpers';
import { useNavigate } from '@namespace/router';
import { useConfirmDocumentsRedirectUrl } from '../../hooks/useConfirmDocumentsRedirectUrl';
import {
  BANK_ID_VERIFICATION_METHOD,
  DIIA_VERIFICATION_METHOD,
  PHOTO_VERIFICATION_METHOD,
  RADIO_GROUP_ELEMENTS,
  VIDEO_VERIFICATION_METHOD
} from '../constants';
import { isMethodAvailable } from '../utils/isMethodAvailable';
import { isMethodVisible } from '../utils/isMethodVisible';
import { parseOptionsResponse } from '../utils/parseOptionsResponse';

export const useVerificationForm = () => {
  const navigate = useNavigate();
  const { isDesktop } = useDeviceStore();
  const { diiaVerification, kycaidVerification } = useGeneralRoutes();
  const { urlSuccess, urlFailure } = useConfirmDocumentsRedirectUrl();
  const { showBankIDForm = true } = useUserSettings();
  const { verification: { enableVideoVerification = true } = {} } =
    useOtherSettings();

  const {
    isFetching,
    verificationOption: availableMethods,
    fetchBankIDFormUrl,
    fetchDiiaFormUrl,
    fetchMakePhotoFormUrl,
    fetchMakeVideoFormUrl
  } = useConfirmDocuments({
    urlSuccess,
    urlFailure,
    shouldFetchOptions: true,
    parseOptionsResponse
  });
  const logAmplitude = useLogAmplitude();

  const filteredRadioGroupElements = useMemo(
    () =>
      RADIO_GROUP_ELEMENTS.filter(
        isMethodAvailable({ availableMethods })
      ).filter(
        isMethodVisible({
          showBankIDForm,
          showVideoVerification: enableVideoVerification
        })
      ),
    [availableMethods, showBankIDForm, enableVideoVerification]
  );

  const handleBankIDVerify = useCallback(async () => {
    const url = await fetchBankIDFormUrl();

    if (url) {
      navigate(
        urlWithParams(kycaidVerification, {
          kycaidUrl: url
        })
      );
    }
  }, [fetchBankIDFormUrl, kycaidVerification, navigate]);

  const handleMakePhotoVerify = useCallback(async () => {
    const url = await fetchMakePhotoFormUrl();

    if (url) {
      navigate(
        urlWithParams(kycaidVerification, {
          kycaidUrl: url
        })
      );
    }
  }, [fetchMakePhotoFormUrl, kycaidVerification, navigate]);

  const handleMakeVideoVerify = useCallback(async () => {
    const url = await fetchMakeVideoFormUrl();

    if (url) {
      window.location.href = url;
    }
  }, [fetchMakeVideoFormUrl]);

  const handleDiiaVerify = useCallback(async () => {
    const url = await fetchDiiaFormUrl();

    if (url) {
      if (isDesktop) {
        navigate(urlWithParams(diiaVerification, { qrCodeUrl: url }));
      } else {
        window.location.href = url;
      }
    }
  }, [diiaVerification, fetchDiiaFormUrl, isDesktop, navigate]);

  const onSubmit = useCallback(
    async ({ method }) => {
      if (method === BANK_ID_VERIFICATION_METHOD) {
        return handleBankIDVerify();
      }

      if (method === PHOTO_VERIFICATION_METHOD) {
        try {
          await logAmplitude({
            actionName: LOG_ACTIONS.VERIFICATION_CLICK,
            attributes: { verification_type: 'photo' }
          });
        } catch (error) {
          console.error('Failed to log Amplitude verification action', error);
        }

        return handleMakePhotoVerify();
      }

      if (method === VIDEO_VERIFICATION_METHOD) {
        try {
          await logAmplitude({
            actionName: LOG_ACTIONS.VERIFICATION_CLICK,
            attributes: { verification_type: 'photo' }
          });
        } catch (error) {
          console.error('Failed to log Amplitude verification action', error);
        }

        return handleMakeVideoVerify();
      }

      if (method === DIIA_VERIFICATION_METHOD) {
        try {
          await logAmplitude({
            actionName: LOG_ACTIONS.VERIFICATION_CLICK,
            attributes: { verification_type: 'diia' }
          });
        } catch (error) {
          console.error('Failed to log Amplitude verification action', error);
        }

        return handleDiiaVerify();
      }

      return null;
    },
    [
      handleBankIDVerify,
      handleMakePhotoVerify,
      logAmplitude,
      handleMakeVideoVerify,
      handleDiiaVerify
    ]
  );

  return {
    isFetching,
    filteredRadioGroupElements,
    onSubmit
  };
};
