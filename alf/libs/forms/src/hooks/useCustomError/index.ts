import { useCallback, useEffect, useState } from 'react';

const useCustomError = (customError?: string, keepError?: boolean) => {
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (customError) {
      setErrorMessage(customError);
    }
  }, [setErrorMessage, customError]);

  const customErrorHandler = useCallback(() => {
    if (errorMessage && !keepError) {
      setErrorMessage('');
    }
  }, [errorMessage, setErrorMessage, keepError]);

  if (!customError) {
    return { errorMessage: '', customErrorHandler: () => {} };
  }

  return { errorMessage, customErrorHandler };
};

export default useCustomError;
