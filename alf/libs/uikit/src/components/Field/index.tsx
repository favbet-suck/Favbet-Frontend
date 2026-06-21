import { ComponentType, FC, HTMLAttributes } from 'react';
import clsx from 'clsx';
import { AText } from '../AText';
import { Box } from '../Box';
import { Label } from '../Label';

import styles from './index.module.css';

const htIntents = {
  error: 'color_error',
  success: 'color_3',
  default: 'color_3'
} as const;

type LabelPosition = 'left' | 'top';
type IntentType = keyof typeof htIntents;

export interface ControlProps {
  intent: IntentType;
  [key: string]: unknown;
}

interface FieldProps extends HTMLAttributes<HTMLDivElement> {
  labelPosition?: LabelPosition;
  label?: string;
  labelProps?: HTMLAttributes<HTMLDivElement>;
  helpText?: string;
  intent?: IntentType;
  control?: ComponentType<ControlProps>;
  disabled?: boolean;
  size?: 's' | 'm';
  checked?: boolean;
}

export const Field: FC<FieldProps> = ({
  labelPosition = 'left',
  label = '',
  labelProps = {},
  helpText = '',
  intent = 'default',
  control: Control,
  ...props
}) => {
  const labelComponent = (
    <Label
      {...labelProps}
      className={clsx([
        styles.label,
        styles[`label-${labelPosition}`],
        labelProps.className
      ])}
    >
      {label}
    </Label>
  );

  const hT = helpText && (
    <Box left="s" top="xs" align="center">
      <AText breed="R" size="s" intent={htIntents[intent]}>
        {helpText}
      </AText>
    </Box>
  );

  const control = Control ? <Control {...props} intent={intent} /> : null;

  if (labelPosition === 'top') {
    return (
      <Box align="start" direction="column">
        {labelComponent}
        <Box direction="column">
          {control}
          {hT}
        </Box>
      </Box>
    );
  }

  return (
    <Box direction="column">
      <Box align="center" direction="row">
        {labelComponent}
        {control}
      </Box>
      <Box>
        <Box style={{ visibility: 'hidden' }}>{labelComponent}</Box>
        {hT}
      </Box>
    </Box>
  );
};
