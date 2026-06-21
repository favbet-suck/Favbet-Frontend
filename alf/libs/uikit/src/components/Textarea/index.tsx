import {
  cloneElement,
  FC,
  isValidElement,
  ReactElement,
  Ref,
  TextareaHTMLAttributes
} from 'react';
import clsx from 'clsx';
import { ELEMENT_NAMES, getPartnerComponent } from '@namespace/themes';
import { Box } from '../Box';

import styles from './index.module.css';

type ResizeOption = 'none' | 'vertical' | 'horizontal';
type IntentOption = 'default' | 'error' | 'success';
type SizeOption = 's' | 'm';

export interface TextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  inputRef?: Ref<HTMLTextAreaElement>;
  size?: SizeOption;
  className?: string;
  wrapperClassName?: string;
  resize?: ResizeOption;
  intent?: IntentOption;
  isFullFieldBorder?: boolean;
  bottomElement?: ReactElement<{ className?: string }>;
  hint?: string;
  value: string;
}

export const getResizeCls = (resize: ResizeOption) =>
  resize ? styles[`resize${resize[0].toUpperCase() + resize.slice(1)}`] : '';

export const TextArea: FC<TextAreaProps> = getPartnerComponent(
  ({
    inputRef,
    className = '',
    resize = 'none',
    size = 's',
    wrapperClassName = '',
    intent = 'default',
    bottomElement = null,
    isFullFieldBorder = false,
    ...rest
  }) => {
    return (
      <Box className={clsx(wrapperClassName, styles[size], styles[intent])}>
        <textarea
          ref={inputRef}
          className={clsx(
            styles.textarea,
            className,
            getResizeCls(resize),
            isFullFieldBorder ? styles.fullBorder : ''
          )}
          {...rest}
        />
        {isValidElement(bottomElement) &&
          cloneElement(bottomElement, {
            className: clsx(
              bottomElement.props.className,
              styles.borderBottomCustom
            )
          })}
      </Box>
    );
  },
  ELEMENT_NAMES.TEXT_AREA
);
