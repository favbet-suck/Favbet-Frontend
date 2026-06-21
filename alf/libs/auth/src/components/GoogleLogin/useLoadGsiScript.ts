import { useEffect, useRef, useState } from 'react';

export type UseLoadGsiScriptOptions = {
  nonce?: string;
  onScriptLoadSuccess?: () => void;
  onScriptLoadError?: () => void;
};

const GOOGLE_SDK_URL = 'https://accounts.google.com/gsi/client';

export const useLoadGsiScript = (
  options: UseLoadGsiScriptOptions = {}
): boolean => {
  const { nonce, onScriptLoadSuccess, onScriptLoadError } = options;

  const [scriptLoadedSuccessfully, setScriptLoadedSuccessfully] =
    useState(false);

  const onScriptLoadSuccessRef = useRef(onScriptLoadSuccess);
  onScriptLoadSuccessRef.current = onScriptLoadSuccess;

  const onScriptLoadErrorRef = useRef(onScriptLoadError);
  onScriptLoadErrorRef.current = onScriptLoadError;

  useEffect(() => {
    if (window?.google?.accounts?.oauth2) {
      setScriptLoadedSuccessfully(true);
      onScriptLoadSuccessRef.current?.();

      return;
    }

    const scriptTag = document.createElement('script');
    scriptTag.src = GOOGLE_SDK_URL;
    scriptTag.async = true;
    scriptTag.defer = true;
    scriptTag.onload = () => {
      setScriptLoadedSuccessfully(true);
      onScriptLoadSuccessRef.current?.();
    };
    scriptTag.onerror = () => {
      setScriptLoadedSuccessfully(false);
      onScriptLoadErrorRef.current?.();
    };

    if (nonce) {
      scriptTag.nonce = nonce;
    }

    document.body.appendChild(scriptTag);
  }, [nonce]);

  return scriptLoadedSuccessfully;
};
