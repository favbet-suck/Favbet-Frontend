import { useEffect } from 'react';
import { Controller, RegisterOptions, useFormContext } from 'react-hook-form';
import { AText, Box, ToggleCheckbox } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import Control from '../../common/Control';
import useCustomError from '../../hooks/useCustomError';
import getFormError from '../../utils/getFormError';

import styles from './index.module.css';

type ToggleCheckboxInfoProps = {
  name: string;
  label?: string;
  classNames?: {
    wrapperClassName?: string;
    [key: string]: string | undefined;
  };
  rules?: RegisterOptions;
  hint?: string;
  onChange?: (value: boolean) => void;
  customError?: string;
  [key: string]: unknown;
};

export const ToggleCheckboxInfo = ({
  name,
  label = '',
  classNames = {},
  rules = {},
  hint,
  onChange = () => {},
  customError = '',
  ...props
}: ToggleCheckboxInfoProps) => {
  const { t } = useI18n();
  const { wrapperClassName = '' } = classNames;
  const methods = useFormContext();
  const {
    control,
    formState: { errors },
    watch
  } = methods;
  const fieldWatched = watch(name);
  const { errorMessage, customErrorHandler } = useCustomError(customError);

  useEffect(() => onChange(fieldWatched), [fieldWatched, onChange]);

  return (
    <Control
      error={getFormError(name, errors, t) || t(errorMessage)}
      onClick={customErrorHandler}
      hint={hint}
      classNames={{
        ...classNames,
        wrapperClassName
      }}
    >
      <Box align="center">
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({
            field: {
              /* eslint-disable-next-line @typescript-eslint/no-unused-vars */
              ref,
              ...field
            }
          }) => {
            const { value: controllerValue, ...controllerFields } = field;

            return (
              <ToggleCheckbox
                checked={Boolean(controllerValue)}
                label={t(label)}
                {...props}
                {...field}
                {...controllerFields}
                name={name}
              />
            );
          }}
        />
        <AText className={styles.label} breed="R" size="m" color="txt_color_2">
          {t(label)}
        </AText>
      </Box>
    </Control>
  );
};
