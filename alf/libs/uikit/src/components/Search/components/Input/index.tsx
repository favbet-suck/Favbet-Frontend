import { FC, useCallback, useRef, useState } from 'react';
import { Icon } from '@namespace/icons2';
import { Box } from '../../../Box';

import styles from './index.module.css';

interface InputProps {
  value: string;
  onChange: (value: string) => void;
  isAutofocus?: boolean;
  isExpanded?: boolean;
  onExpand: (isExpanded: boolean) => void;
  placeholder?: string;
  setIsActive: (isActive: boolean) => void;
  disabled?: boolean;
  'data-role'?: string;
}

export const Input: FC<InputProps> = ({
  value,
  onChange,
  isAutofocus = false,
  isExpanded = true,
  onExpand,
  placeholder,
  setIsActive,
  disabled = false,
  'data-role': dataRole
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(isAutofocus);

  const handleExpand = useCallback(() => {
    onExpand(!isExpanded);
    setIsFocused(!isExpanded);
    if (!isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded, onExpand]);

  const handleDelete = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
    onChange('');
  }, [onChange]);

  const handleFocus = useCallback(() => {
    setIsActive(true);
    setIsFocused(true);
  }, [setIsActive]);

  const handleBlur = useCallback(() => {
    setIsActive(false);
    if (!value) {
      handleExpand();
    } else {
      setIsFocused(false);
    }
  }, [handleExpand, setIsActive, value]);

  return (
    <Box
      align="center"
      padding="s m"
      className={`${styles.wrapper} ${isFocused ? styles.focus : ''}`}
      data-role="input-wrapper"
    >
      <Box
        align="center"
        justify="center"
        className={styles.searchIconWrap}
        onClick={handleExpand}
        data-role="input-icon-wrapper"
      >
        <Icon
          name="icons/general/action/search"
          size="m"
          className={styles.icon}
        />
      </Box>
      {isExpanded && (
        <>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus={isFocused}
            className={styles.input}
            placeholder={placeholder}
            disabled={disabled}
            data-role={dataRole}
          />
          {Boolean(value) && (
            <Box
              align="center"
              justify="center"
              onClick={handleDelete}
              className={styles.deleteIconWrap}
              data-role="delete-icon-wrap"
            >
              <Icon
                name="icons/general/action/close"
                size="s"
                className={styles.icon}
                data-role="delete-icon"
              />
            </Box>
          )}
        </>
      )}
    </Box>
  );
};
