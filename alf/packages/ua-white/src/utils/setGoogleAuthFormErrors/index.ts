import type { JSX } from 'react';
import { FORM_ERRORS_TYPES } from '@namespace/forms';
import { TFunction } from '@namespace/i18n';
import {
  authViaSocialTypes,
  getBlockErrorMessage,
  isRestrictedUserError
} from '@namespace/user';

type SetGoogleAuthFormErrorsParams = {
  data: authViaSocialTypes.Response['data'];
  setFormErrors: (args: {
    errors: Array<{
      key: string;
      error: boolean;
      message: string | JSX.Element;
    }>;
    setError: (name: string, error: unknown) => void;
  }) => void;
  setError: (name: string, error: unknown) => void;
  t: TFunction;
};

export const setGoogleAuthFormErrors = ({
  data,
  setFormErrors,
  setError,
  t
}: SetGoogleAuthFormErrorsParams) => {
  let errorMessage: string | JSX.Element = t(
    'web.login.error.socialloginerror'
  );

  if (isRestrictedUserError(data)) {
    const { blockCode } = data;
    errorMessage = getBlockErrorMessage({
      blockCode,
      mainAccountEmail: data?.mainAccountEmail,
      t
    });
  }

  setFormErrors({
    errors: [
      {
        key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
        error: true,
        message: errorMessage
      }
    ],
    setError
  });
};
