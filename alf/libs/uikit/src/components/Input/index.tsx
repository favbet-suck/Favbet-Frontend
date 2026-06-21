import {
  ChangeEvent,
  cloneElement,
  FC,
  FocusEvent,
  MouseEvent,
  ReactElement,
  Ref,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { IMaskInput } from 'react-imask';
import clsx from 'clsx';
import { Icon } from '@namespace/icons2';
import { ELEMENT_NAMES, getPartnerComponent } from '@namespace/themes';
import { getInputVariant } from '../../../helpers';
import { useCombinedRefs } from '../../hooks/useCombinedRefs';
import { AText } from '../AText';
import { Box } from '../Box';
import { Label } from '../Label';

import styles from './index.module.css';

const maybeEmptyString = (a: string | null | undefined): string => a || '';

type IMaskInputProps = React.ComponentProps<typeof IMaskInput>;

type InputComponentType =
  | React.ElementType
  | React.ComponentType<IMaskInputProps>;

export type InputType =
  | 'text'
  | 'password'
  | 'email'
  | 'number'
  | 'tel'
  | 'hidden';

export type InputSize = 'xs' | 's' | 'm';

export type InputIntent = 'error' | 'success' | 'default' | 'ghost';

export interface InputProps {
  name?: string;
  inputRef?: Ref<HTMLInputElement>;
  type?: InputType;
  className?: string;
  isFullFieldBorder?: boolean;
  labelClassName?: string;
  placeholder?: string;
  wrapperClassName?: string;
  clearable?: boolean;
  onClean?: (value: string) => void;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  align?: 'left' | 'center' | 'right';
  size?: InputSize;
  iconSize?: string | number;
  passIconSize?: 'xs' | 's' | 'm';
  value?: string;
  icon?: ReactElement;
  iconLeft?: ReactElement;
  intent?: InputIntent;
  mask?: string;
  onFocus?: (e: FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
  'data-role'?: string;
  validator?: (value: number | string) => boolean;
  bottomElement?: ReactElement;
  postInputLabel?: string;
  id?: string;
  readOnly?: boolean;
  maxLength?: number;
  min?: number;
  disabled?: boolean;
  autocomplete?: string;
  maskChar?: string;
  onClick?: () => void;
  isDisabledBottomElement?: boolean;
  isAutoFocus?: boolean;
  onLinkClick?: () => void;
  inputLinkLabel?: string;
  definitions?: object;
  variant?: string;
  [key: string]: unknown;
}

type MaskedInputRef = HTMLInputElement & {
  getInputDOMNode?: () => HTMLInputElement;
};

export const Input: FC<InputProps> = getPartnerComponent((props) => {
  const {
    inputRef = null,
    type = 'text',
    className = '',
    labelClassName = '',
    isFullFieldBorder = false,
    placeholder = '',
    wrapperClassName = '',
    clearable = false,
    onClean,
    onChange,
    align = 'left',
    size = 's',
    iconSize,
    value = '',
    icon = null,
    iconLeft = null,
    passIconSize = '',
    intent = 'default',
    mask = '',
    onFocus,
    onBlur,
    'data-role': dataRole,
    validator,
    bottomElement = null,
    postInputLabel,
    isDisabledBottomElement = false,
    id,
    isAutoFocus = false,
    onLinkClick,
    inputLinkLabel,
    maskChar = '_',
    definitions,
    variant,
    ...rest
  } = props;

  const isFocusedRef = useRef(false);
  const innerRef = useRef<MaskedInputRef | null>(null);
  const combinedRef = useCombinedRefs(inputRef, innerRef);
  const { isCompact } = getInputVariant(variant);

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const [lazy, setLazy] = useState(maskChar !== '');
  const [unmaskedValue, setUnmaskedValue] = useState('');

  useEffect(() => {
    if (isFocusedRef.current || isAutoFocus) {
      if (mask && innerRef.current?.getInputDOMNode) {
        innerRef.current.getInputDOMNode().focus();
      } else {
        innerRef.current?.focus?.();
      }
    }
  }, [isAutoFocus, mask]);

  const togglePasswordVisibility = useCallback(
    () => setIsPasswordVisible((prevState) => !prevState),
    [setIsPasswordVisible]
  );

  const clean = useCallback(
    (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      onChange?.({ target: { value: '' } } as ChangeEvent<HTMLInputElement>);
      onClean?.('');

      innerRef.current?.focus?.();
    },
    [onClean, onChange]
  );

  const handleFocus = useCallback(
    (e: FocusEvent<HTMLInputElement>) => {
      isFocusedRef.current = true;
      if (mask && unmaskedValue === '') {
        setLazy(false);
      }
      onFocus?.(e);
    },
    [onFocus, mask, unmaskedValue]
  );

  const handleBlur = useCallback(
    (e: FocusEvent<HTMLInputElement>) => {
      isFocusedRef.current = false;

      if (unmaskedValue === '') {
        setLazy(true);
      }

      onBlur?.(e);
    },
    [onBlur, unmaskedValue]
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const isValid = !validator || validator?.(e.target.value);
      return isValid && onChange?.(e);
    },
    [validator, onChange]
  );

  const handleAccept = useCallback(
    (
      _: string,
      { unmaskedValue: unmasked }: { unmaskedValue: string },
      e: ChangeEvent<HTMLInputElement>
    ) => {
      if (maskChar !== '') {
        setUnmaskedValue(unmasked);
      }
      if (e) {
        handleChange(e);
      }
    },
    [handleChange, maskChar]
  );

  const wrapperClasses = clsx([
    styles.wrapper,
    wrapperClassName,
    styles[align],
    styles[size],
    styles[intent],
    clearable && styles.isClearable,
    icon && styles.withIcon,
    iconLeft && styles.iconLeft,
    type === 'password' && styles.password
  ]);

  useEffect(() => {
    if (!(maskChar === '' || value === '' || value === undefined)) {
      setLazy(false);
    }
  }, [maskChar, value]);

  const InputComponent: InputComponentType = mask ? IMaskInput : 'input';

  const inputComponentProps = useMemo(
    () =>
      mask
        ? {
            unmask: false,
            placeholderChar: maskChar,
            lazy: maskChar === '' ? true : lazy,
            onAccept: handleAccept,
            overwrite: true,
            mask,
            definitions: {
              // Backward compatibility with react-input-mask
              '9': /[0-9]/,
              ...(definitions || {})
            }
          }
        : { onChange: handleChange },
    [definitions, handleAccept, handleChange, lazy, mask, maskChar]
  );

  return (
    <Box
      data-role={`${dataRole}-wrapper`}
      className={wrapperClasses}
      direction="column"
    >
      {iconLeft && (
        <Box
          component="span"
          className={clsx(styles.iconLeftContainer, {
            [styles.compact]: isCompact
          })}
          direction="column"
          align="center"
          justify="center"
        >
          {cloneElement(
            iconLeft as ReactElement<{
              size: unknown;
            }>,
            { size: iconSize || size }
          )}
        </Box>
      )}
      <InputComponent
        ref={combinedRef}
        type={isPasswordVisible ? 'text' : type}
        className={clsx(styles.input, className, {
          [styles.fullBorder]: isFullFieldBorder,
          [styles.compact]: isCompact
        })}
        placeholder={placeholder}
        value={maybeEmptyString(value)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        id={id}
        data-role={dataRole}
        {...inputComponentProps}
        {...rest}
      />
      {postInputLabel && (
        <Label htmlFor={id} className={clsx([styles.label, labelClassName])}>
          {postInputLabel}
        </Label>
      )}
      {clearable && value && (
        <Box
          data-role="input-clear-button"
          onClick={clean}
          className={styles.clear}
          direction="column"
        >
          <Icon size={size} name="icons/general/action/close" />
        </Box>
      )}
      {type === 'password' && (
        <Box
          data-role={`password-eye-${isPasswordVisible ? 'hide' : 'show'}`}
          component="span"
          onClick={togglePasswordVisibility}
          className={styles.showPassIcon}
          align="center"
          justify="center"
        >
          <Icon
            className={clsx(styles.passIcon, {
              [styles.compact]: isCompact
            })}
            size={passIconSize || size}
            name={
              isPasswordVisible
                ? 'icons/general/state/hide'
                : 'icons/general/state/show'
            }
          />
        </Box>
      )}
      {inputLinkLabel && (
        <AText
          className={styles.inputLink}
          onClick={onLinkClick}
          color="txt_link"
          breed="R"
          size="l"
        >
          {inputLinkLabel}
        </AText>
      )}
      {icon && (
        <Box
          component="span"
          className={styles.iconContainer}
          direction="column"
        >
          {cloneElement(
            icon as ReactElement<{
              size: unknown;
            }>,
            { size: iconSize || size }
          )}
        </Box>
      )}
      {bottomElement &&
        intent !== 'ghost' &&
        cloneElement(
          bottomElement as ReactElement<{
            className: string;
            disabled?: boolean;
          }>,
          {
            className: styles.borderBottomCustom,
            disabled: isDisabledBottomElement
          }
        )}
    </Box>
  );
}, ELEMENT_NAMES.INPUT);
