import React, { createContext, ReactNode, useContext, useMemo } from 'react';
import { useLoadGsiScript, UseLoadGsiScriptOptions } from './useLoadGsiScript';

interface GoogleOAuthContextProps {
  clientId: string;
  scriptLoadedSuccessfully: boolean;
}

const GoogleOAuthContext = createContext<GoogleOAuthContextProps>(null!);

interface GoogleOAuthProviderProps extends UseLoadGsiScriptOptions {
  clientId: string;
  children: ReactNode;
}

export const GoogleOAuthProvider = ({
  clientId,
  nonce,
  onScriptLoadSuccess,
  onScriptLoadError,
  children
}: GoogleOAuthProviderProps) => {
  const scriptLoadedSuccessfully = useLoadGsiScript({
    nonce,
    onScriptLoadSuccess,
    onScriptLoadError
  });

  const contextValue = useMemo(
    () => ({
      clientId,
      scriptLoadedSuccessfully
    }),
    [clientId, scriptLoadedSuccessfully]
  );

  return (
    <GoogleOAuthContext.Provider value={contextValue}>
      {children}
    </GoogleOAuthContext.Provider>
  );
};

export const useGoogleOAuth = () => {
  const context = useContext(GoogleOAuthContext);

  if (!context) {
    throw new Error(
      'Google OAuth components must be used within GoogleOAuthProvider'
    );
  }

  return context;
};
