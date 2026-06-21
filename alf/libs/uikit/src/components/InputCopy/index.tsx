import { ChangeEvent, FC, useCallback, useRef, useState } from 'react';
import { Icon } from '@namespace/icons2';
import { AText } from '../AText';
import { Input } from '../Input';

import styles from './index.module.css';

interface InputCopyProps {
  value?: string;
  tooltipText?: string;
  tooltipColor?: string;
  iconColor?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onClean?: (value: string) => void;
}

export const InputCopy: FC<InputCopyProps> = ({
  tooltipText = '',
  tooltipColor = 'po_txt_color_2',
  iconColor = 'po_txt_color_1',
  ...props
}) => {
  const [isDisplayTooltip, setIsDisplayTooltip] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const displayTooltip = useCallback(() => {
    setIsDisplayTooltip(true);
    setTimeout(() => {
      setIsDisplayTooltip(false);
    }, 1000);
  }, []);

  const onCopy = useCallback(async () => {
    const inputValue = inputRef?.current?.value;
    if (inputValue) {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(inputValue);
        await displayTooltip();
      } else {
        inputRef.current?.select();
        const successful = document.execCommand('copy');
        if (successful) {
          displayTooltip();
        }
      }
    }
  }, [displayTooltip]);

  return (
    <div className={styles.container}>
      {isDisplayTooltip && (
        <div className={styles.tooltip}>
          <AText size="m" color={tooltipColor}>
            {tooltipText}
          </AText>
        </div>
      )}
      <Input
        inputRef={inputRef}
        readOnly={true}
        icon={
          <Icon
            size="m"
            name="icons/general/action/copy"
            color={iconColor}
            onClick={onCopy}
            className={styles.copyIcon}
          />
        }
        {...props}
      />
    </div>
  );
};
