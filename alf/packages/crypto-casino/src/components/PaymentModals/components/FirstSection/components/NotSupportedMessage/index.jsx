import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { IconMap } from './icons';

import styles from './index.module.css';

export const NotSupportedMessage = ({ message, icon, classNames = {} }) => {
  // TODO: why we need to use map?
  const Icon = IconMap[icon?.toUpperCase() || 'NOT_SUPPORTED_REGION'];

  const {
    wrapperClassName = '',
    iconClassName = '',
    messageClassName = ''
  } = classNames;

  return (
    <Box className={clsx(styles.wrapper, wrapperClassName)} align="center">
      <Icon className={clsx(styles.icon, iconClassName)} />
      <AText color="input_txt" className={messageClassName}>
        {message}
      </AText>
    </Box>
  );
};
