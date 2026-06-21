import React from 'react';
import { Controller, RegisterOptions } from 'react-hook-form';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { Control } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const EmailSavingInputFieldControl = ({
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
  actionType = 'color1',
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
  actionType: 'color1' | 'color2';
  buttonProps?: Record<string, unknown>;
}) => {
  const { t } = useI18n();

  const { buttonClassName = '' } = classNames;
  const id = 'email-saving-input-field-control';

  return (
    <Control
      key={id}
      classNames={classNames}
      error={error}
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

        <Button
          onClick={onSave}
          intent="primary"
          actionType={actionType}
          size="l"
          className={clsx([styles.button, buttonClassName])}
          data-role={`${dataRole}-btn`}
          disabled={Boolean(error) || disableSave}
          {...buttonProps}
        >
          {t('web.personaloffice.profile.data.emailsavebutton')}
        </Button>
      </Box>
    </Control>
  );
};
