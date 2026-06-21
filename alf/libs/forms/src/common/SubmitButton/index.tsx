import { Fragment } from 'react';
import { FieldValues, FormState, useFormContext } from 'react-hook-form';
import clsx from 'clsx';
import { Button, ButtonSize } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import useDirty from '../../hooks/useDirty';

import styles from './index.module.css';

const hasErrors = <T extends FieldValues>(formState: FormState<T>) => {
  return Object.keys(formState.errors).length > 0;
};

type ClassNames = {
  className?: string;
  disabledClassName?: string;
  animationClassName?: string;
  contentClass?: string;
};

type SubmitButtonProps = {
  value?: string;
  size?: ButtonSize;
  classNames?: ClassNames;
  dataGmt?: string;
  'data-role'?: string;
  disabled?: boolean;
  enableIsValid?: boolean;
  enableIsDirty?: boolean;
  dirtyFields?: string[];
  defaultValues?: Record<string, string>;
  onClick?: () => void;
  formProps?: {
    isLoading?: boolean;
    loadingOnDisabled?: boolean;
  };
  valueParams?: string[];
  secondaryElement?: React.ReactNode;
  children?: React.ReactNode;
};

const SubmitButton = ({
  value,
  size = 'l',
  classNames = {},
  dataGmt = '',
  'data-role': dataRole = 'submit-btn',
  disabled = false,
  enableIsValid = false,
  enableIsDirty = false,
  dirtyFields = [],
  defaultValues = {},
  onClick = () => {},
  formProps = {},
  valueParams = [],
  secondaryElement,
  children,
  ...props
}: SubmitButtonProps) => {
  const {
    className = '',
    disabledClassName = '',
    animationClassName = '',
    contentClass = ''
  } = classNames;
  const { t } = useI18n();
  const { formState } = useFormContext();
  const { isLoading = false, loadingOnDisabled = false } = formProps;

  const isFormChanged = useDirty(defaultValues, dirtyFields);
  const disabledFlag = isDisabled({
    disabled,
    enableIsDirty,
    isFormChanged,
    enableIsValid,
    formState
  });

  const processing = loadingOnDisabled ? disabledFlag || isLoading : isLoading;
  return [
    <Button
      key="button"
      onClick={onClick}
      type="submit"
      disabled={disabledFlag}
      data-gmt={dataGmt}
      data-role={`${dataRole}${disabled ? '-disabled' : ''}`}
      size={size}
      className={clsx([
        styles.button,
        className,
        disabledFlag && disabledClassName,
        !disabled && animationClassName
      ])}
      contentClass={contentClass}
      processing={processing}
      {...props}
    >
      {children || t(value || '', valueParams)}
    </Button>,
    secondaryElement && <Fragment key="secondary">{secondaryElement}</Fragment>
  ];
};

export default SubmitButton;

type IsDisabledProps<T extends FieldValues = FieldValues> = {
  disabled: boolean;
  enableIsDirty?: boolean;
  isFormChanged?: boolean;
  enableIsValid?: boolean;
  formState: FormState<T>;
};

export const isDisabled = <T extends FieldValues = FieldValues>({
  disabled,
  enableIsDirty,
  isFormChanged,
  enableIsValid,
  formState
}: IsDisabledProps<T>) => {
  if (disabled) {
    return true;
  }
  // BE AWARE: just reading "isValid" ("formState.isValid") prop forces revalidation
  if (enableIsValid) {
    return !formState.isValid;
  }
  if (isFormChanged && !hasErrors(formState)) {
    return false;
  }
  return enableIsDirty && !isFormChanged;
};
