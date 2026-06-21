import React from 'react';
import { Controller, RegisterOptions } from 'react-hook-form';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { Control } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const EmailSavingAndVerifyInputFieldControl = ({
  name,
  control,
  rules,
  render,
  classNames,
  error,
  onSave,
  label,
  'data-role': dataRole,
  disableSave,
  buttonText = 'personalOffice.profile.data.emailVerifyButton',
  isDisplayButton = true,
  hint,
  buttonProps = {}
}: {
  classNames: { buttonClassName?: string };
  rules: RegisterOptions;
  render: (...args: unknown[]) => React.ReactElement;
  label: string;
  name: string;
  'data-role': string;
  error: unknown;
  control: typeof Control;
  onSave: () => void;
  disableSave: boolean;
  buttonText?: string;
  isDisplayButton?: boolean;
  hint?: React.ReactNode;
  buttonProps?: object;
}) => {
  const { t } = useI18n();

  const { buttonClassName = '' } = classNames;
  const id = 'email-saving-and-verify-input-field-control';

  return (
    <Control
      key={id}
      classNames={classNames}
      error={error}
      hint={hint}
      id={id}
      label={label}
      data-role={dataRole}
    >
      <Box align="center">
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={render}
        />

        {isDisplayButton && (
          <Button
            onClick={onSave}
            intent="primary"
            actionType="color1"
            size="l"
            className={clsx([styles.button, buttonClassName])}
            data-role={`${dataRole}-btn`}
            disabled={Boolean(error) || disableSave}
            {...buttonProps}
          >
            {t(buttonText)}
          </Button>
        )}
      </Box>
    </Control>
  );
};
