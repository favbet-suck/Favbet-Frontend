import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type FormHelpText = {
  children: React.ReactNode;
  icon: string;
  textColor?: string;
  iconColor?: string;
  iconSize?: string;
  className?: string;
  iconClassName?: string;
  'data-role'?: string;
};

export const FormHelpText = ({
  children,
  icon,
  textColor = 'po_txt_color_3',
  iconColor = 'po_txt_color_3',
  iconSize = 'xs',
  className = '',
  iconClassName = '',
  'data-role': dataRole = ''
}: FormHelpText) => {
  return (
    <Box align="start" padding="0 s" className={className}>
      {Boolean(icon) && (
        <Icon
          name={icon}
          size={iconSize}
          color={iconColor}
          className={clsx(iconClassName, styles.icon)}
        />
      )}
      <AText
        breed="R"
        size="s"
        color={textColor}
        data-role={dataRole && `${dataRole}-text`}
      >
        {children}
      </AText>
    </Box>
  );
};
