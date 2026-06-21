import { useCallback, useEffect, useRef } from 'react';
import { useGoogleOAuth } from './GoogleOAuthProvider';
import {
  CodeClientConfig,
  CodeResponse,
  NonOAuthError,
  OverridableTokenClientConfig,
  TokenClientConfig,
  TokenResponse
} from './types';

interface ImplicitFlowOptions
  extends Omit<TokenClientConfig, 'client_id' | 'scope' | 'callback'> {
  onSuccess?: (
    tokenResponse: Omit<
      TokenResponse,
      'error' | 'error_description' | 'error_uri'
    >
  ) => void;
  onError?: (
    errorResponse: Pick<
      TokenResponse,
      'error' | 'error_description' | 'error_uri'
    >
  ) => void;
  onNonOAuthError?: (nonOAuthError: NonOAuthError) => void;
  scope?: TokenClientConfig['scope'];
  overrideScope?: boolean;
}

interface AuthCodeFlowOptions
  extends Omit<CodeClientConfig, 'client_id' | 'scope' | 'callback'> {
  onSuccess?: (
    codeResponse: Omit<
      CodeResponse,
      'error' | 'error_description' | 'error_uri'
    >
  ) => void;
  onError?: (
    errorResponse: Pick<
      CodeResponse,
      'error' | 'error_description' | 'error_uri'
    >
  ) => void;
  onNonOAuthError?: (nonOAuthError: NonOAuthError) => void;
  scope?: CodeResponse['scope'];
  overrideScope?: boolean;
}

export type UseGoogleLoginOptionsImplicitFlow = {
  flow?: 'implicit';
} & ImplicitFlowOptions;

export type UseGoogleLoginOptionsAuthCodeFlow = {
  flow?: 'auth-code';
} & AuthCodeFlowOptions;

export type UseGoogleLoginOptions =
  | UseGoogleLoginOptionsImplicitFlow
  | UseGoogleLoginOptionsAuthCodeFlow;

export const useGoogleLogin = ({
  flow = 'implicit',
  scope = '',
  onSuccess,
  onError,
  onNonOAuthError,
  overrideScope,
  state,
  ...props
}: UseGoogleLoginOptions): (() => void) => {
  const { clientId, scriptLoadedSuccessfully } = useGoogleOAuth();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const clientRef = useRef<any>(null);

  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;

  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  const onNonOAuthErrorRef = useRef(onNonOAuthError);
  onNonOAuthErrorRef.current = onNonOAuthError;

  useEffect(() => {
    if (!scriptLoadedSuccessfully) {
      return;
    }

    const clientMethod =
      flow === 'implicit' ? 'initTokenClient' : 'initCodeClient';

    const client = window?.google?.accounts?.oauth2[clientMethod]({
      client_id: clientId,
      scope: overrideScope ? scope : `openid profile email ${scope}`,
      callback: (response: TokenResponse | CodeResponse) => {
        if (response.error) {
          onErrorRef.current?.(response);

          return;
        }

        // @ts-expect-error fix
        onSuccessRef.current?.(response);
      },
      error_callback: (nonOAuthError: NonOAuthError) => {
        onNonOAuthErrorRef.current?.(nonOAuthError);
      },
      state,
      ...props
    });

    clientRef.current = client;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientId, scriptLoadedSuccessfully, flow, scope, state]);

  const loginImplicitFlow = useCallback(
    (overrideConfig?: OverridableTokenClientConfig) =>
      clientRef.current?.requestAccessToken(overrideConfig),
    []
  );

  const loginAuthCodeFlow = useCallback(
    () => clientRef.current?.requestCode(),
    []
  );

  return flow === 'implicit' ? loginImplicitFlow : loginAuthCodeFlow;
};
