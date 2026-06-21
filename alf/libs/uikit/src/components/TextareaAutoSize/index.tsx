import { cloneElement, FC, isValidElement } from 'react';
import clsx from 'clsx';
import { ELEMENT_NAMES, getPartnerComponent } from '@namespace/themes';
import { useAutoSizeTextarea } from '../../hooks/useAutoSizeTextarea';
import { Box } from '../Box';
import { getResizeCls, TextAreaProps } from '../Textarea';

import originalStyles from '../Textarea/index.module.css';
import styles from './index.module.css';

export const TextareaAutoSize: FC<TextAreaProps> = getPartnerComponent(
  ({
    inputRef,
    className = '',
    resize = 'none',
    size = 's',
    wrapperClassName = '',
    intent = 'default',
    bottomElement = null,
    isFullFieldBorder = false,
    placeholder = '',
    value,
    ...rest
  }) => {
    const { combinedRef, handleChange, hiddenTextareaRef } =
      useAutoSizeTextarea({
        inputRef,
        placeholder,
        value
      });

    return (
      <Box
        className={clsx(
          wrapperClassName,
          originalStyles[size],
          originalStyles[intent]
        )}
      >
        <textarea
          ref={combinedRef}
          onChange={handleChange}
          className={clsx(
            originalStyles.textarea,
            getResizeCls(resize),
            isFullFieldBorder ? originalStyles.fullBorder : '',
            className
          )}
          placeholder={placeholder}
          value={value}
          {...rest}
        />
        <textarea
          aria-hidden={true}
          readOnly={true}
          tabIndex={-1}
          ref={hiddenTextareaRef}
          className={clsx(
            styles.textareaHidden,
            originalStyles.textarea,
            getResizeCls(resize),
            isFullFieldBorder ? originalStyles.fullBorder : '',
            className
          )}
        />
        {isValidElement(bottomElement) &&
          cloneElement(bottomElement, {
            className: clsx(
              bottomElement.props.className,
              originalStyles.borderBottomCustom
            )
          })}
      </Box>
    );
  },
  ELEMENT_NAMES.TEXT_AREA_AUTOSIZE
);
