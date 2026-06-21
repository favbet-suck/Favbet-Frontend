import clsx from 'clsx';
import { CoreClose } from '@namespace/common';

import styles from './index.module.css';

const ICON_CONFIG = {
  size: 's',
  color: 'btn_primary_txt_color_2'
};

export const Close = ({ className, ...props }) => {
  return (
    <CoreClose
      {...props}
      isBordered={false}
      iconConfig={ICON_CONFIG}
      className={clsx(styles.close, className)}
    />
  );
};
