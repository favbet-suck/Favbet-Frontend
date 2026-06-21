import { useOtherSettings } from '@namespace/cms';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { GoogleOAuthProvider } from '../GoogleOAuthProvider';
import { useOneTapLogin } from '../useOneTapLogin';

const Runner = ({
  clientId,
  defaultCountry,
  postConversionType
}: {
  clientId: string;
  defaultCountry: string;
  postConversionType: string;
}) => {
  useOneTapLogin({
    clientId,
    defaultCountry,
    postConversionType,
    showPromptOnceReady: true
  });

  return null;
};

export const GoogleOneTapPrompt = () => {
  const { authConfig = {}, postConversionType } = useOtherSettings();

  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const { isAuthViaSocialsEnabled, defaultCountry, platforms } = authConfig;
  const { isOneTapEnabled, clientId, isEnabled } = platforms?.google || {};

  return clientId &&
    isOneTapEnabled &&
    isAuthViaSocialsEnabled &&
    isEnabled &&
    userInfoLoaded &&
    !isLoggedIn ? (
    <GoogleOAuthProvider clientId={clientId}>
      <Runner
        clientId={clientId}
        defaultCountry={defaultCountry}
        postConversionType={postConversionType}
      />
    </GoogleOAuthProvider>
  ) : null;
};
