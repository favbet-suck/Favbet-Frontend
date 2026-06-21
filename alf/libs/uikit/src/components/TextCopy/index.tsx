import { FC, MouseEvent, useCallback } from 'react';
import clsx from 'clsx';
import { identity, noop } from 'lodash-es';
import { Icon, IconSize } from '@namespace/icons2';
import { copyTextToClipboard } from '../../utils/copyTextToClipboard';
import { AText, ATextProps } from '../AText';
import { Box } from '../Box';

import styles from './index.module.css';

type GapOption = 's' | 'xxs' | 'xs' | 'm' | 'ms' | 'l' | 'xl' | 'xxl' | 'xxxl';

interface TextCopyProps extends Omit<ATextProps, 'color'> {
  textDisplay?: string | number;
  textCopy?: string | number;
  textNotify?: string | number;
  infoNotification?: (message: string) => void;
  t?: (key: string, values?: (string | number)[]) => string;
  color?: string;
  iconColor?: string;
  iconSize?: IconSize;
  iconLink?: string;
  iconLeft?: boolean;
  gap?: GapOption;
  dataRoles?: {
    dataRoleText?: string;
    dataRoleIcon?: string;
  };
  classNames?: {
    iconClass?: string;
    copyTextWrapper?: string;
  };
  onCopyClick?: () => void;
  fullTextNotify?: string;
}

export const TextCopy: FC<TextCopyProps> = ({
  textDisplay = '',
  textCopy = '',
  textNotify = '',
  infoNotification = noop,
  t = identity,
  color,
  iconColor,
  iconSize,
  iconLink,
  iconLeft = false,
  gap = 's',
  dataRoles = {},
  classNames = {},
  onCopyClick,
  textNotifyFull,
  ...textProps
}) => {
  const notifyMessage =
    textNotifyFull || t('uikit.textCopy.notification', [textNotify]);
  const { dataRoleText, dataRoleIcon } = dataRoles;
  const { copyTextWrapper = '', iconClass = '' } = classNames;

  const onClick = useCallback(
    async (e: MouseEvent) => {
      e.stopPropagation();
      await copyTextToClipboard(String(textCopy));
      infoNotification(notifyMessage);

      if (onCopyClick) {
        onCopyClick();
      }
    },
    [notifyMessage, infoNotification, textCopy, onCopyClick]
  );

  const copyIcon = (
    <Icon
      className={iconClass}
      size={iconSize || 's'}
      name={iconLink || 'icons/general/action/copy'}
      color={iconColor || color}
      data-role={dataRoleIcon}
    />
  );

  return (
    <Box
      gap={gap}
      onClick={onClick}
      align="center"
      className={clsx(styles.root, copyTextWrapper)}
    >
      {iconLeft && copyIcon}
      {textDisplay && (
        <AText {...textProps} color={color} data-role={dataRoleText}>
          {textDisplay}
        </AText>
      )}
      {!iconLeft && copyIcon}
    </Box>
  );
};
