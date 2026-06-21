import React from 'react';
import clsx from 'clsx';
import { Button } from '@namespace/forms';

import styles from '../../index.module.css';

type PhoneButtonProps = {
  buttonClassName?: string;
  value?: string;
  intent?: string;
  onClick?: () => void;
  'data-role'?: string;
  disabled?: boolean;
  processing?: boolean;
  buttonProps?: object;
};

export const PhoneButton = ({
  buttonClassName,
  buttonProps,
  ...props
}: PhoneButtonProps) => (
  <Button
    classNames={{ className: clsx(styles.phoneButton, buttonClassName) }}
    size="l"
    intent="primary"
    actionType="color1"
    {...props}
    {...buttonProps}
  />
);
