import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import clsx from 'clsx';
import { AlertNotification, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { FORM_ERRORS_TYPES } from '../../constants';
import getFormError from '../../utils/getFormError';

import styles from './index.module.css';

type GlobalErrorProps = {
  classNames?: {
    wrapper?: string;
  };
  clearOnlyGlobalError?: boolean;
};

const GlobalError = ({
  classNames,
  clearOnlyGlobalError = false
}: GlobalErrorProps) => {
  const { t } = useI18n();
  const [prevFormValues, setPrevFormValues] = useState<string | null>(null);
  const methods = useFormContext();
  const {
    formState: { errors },
    clearErrors,
    getValues
  } = methods;

  const globalError =
    getFormError(FORM_ERRORS_TYPES.GLOBAL_ERROR, errors, t) || '';

  const formValues = JSON.stringify(getValues() || {});

  useEffect(() => {
    if (globalError) {
      if (prevFormValues && prevFormValues !== formValues) {
        clearErrors(
          clearOnlyGlobalError ? FORM_ERRORS_TYPES.GLOBAL_ERROR : undefined
        );
      }
      setPrevFormValues(formValues);
    } else {
      setPrevFormValues(null);
    }
  }, [globalError, formValues]);

  if (!globalError) {
    return null;
  }

  return (
    <Box className={clsx(styles.wrapper, classNames?.wrapper)}>
      <AlertNotification message={globalError} type="error" />
    </Box>
  );
};

export default GlobalError;
