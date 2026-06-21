import clsx from 'clsx';
import { Input, InputIntent, InputType } from '@alf/uikit';

import styles from './index.module.css';

type AmountInputProps = {
  inputType: InputType;
  min: number;
  step: number;
  placeholder: string;
  disabled?: boolean;
  inputClassName?: string;
  intent?: InputIntent;
  [key: string]: unknown;
};

const AmountInput = ({
  inputType,
  min,
  step,
  placeholder,
  disabled,
  inputClassName,
  intent,
  ...props
}: AmountInputProps) => {
  return (
    <Input
      type={inputType}
      min={min}
      step={step}
      placeholder={placeholder}
      disabled={disabled}
      className={clsx([styles.amountInput, inputClassName])}
      intent={intent}
      {...props}
    />
  );
};

export default AmountInput;
