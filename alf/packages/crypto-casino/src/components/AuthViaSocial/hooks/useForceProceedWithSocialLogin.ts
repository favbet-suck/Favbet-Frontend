import { useEffect } from 'react';
import { AUTH_VIA_SOCIAL_TYPES } from '@namespace/auth';
import { useDeviceStore } from '@namespace/device';
import { useUrlParamManager, useURLParams } from '@namespace/router';

export const useForceProceedWithSocialLogin = ({
  isSDKLoaded,
  authType,
  handleProceed
}: {
  isSDKLoaded: boolean;
  authType: (typeof AUTH_VIA_SOCIAL_TYPES)[keyof typeof AUTH_VIA_SOCIAL_TYPES];
  handleProceed: () => void;
}) => {
  const { isDesktop } = useDeviceStore();
  const { forceSocialLogin } = useURLParams();
  const { deleteParam } = useUrlParamManager();

  useEffect(() => {
    if (forceSocialLogin === authType && isSDKLoaded) {
      if (isDesktop) {
        handleProceed();
      }

      deleteParam('forceSocialLogin');
    }
  }, [forceSocialLogin, isSDKLoaded, authType, handleProceed, isDesktop]);
};
