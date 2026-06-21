import clsx from 'clsx';
import { CoreClose } from '@namespace/common';

import styles from './index.module.css';

const ICON_CONFIG = {
  size: 'm',
  name: 'icons/general/close',
  color: 'po_subheader_txt_color_1'
};

export const Close = ({ className = '', ...props }) => (
  <CoreClose
    {...props}
    isBordered={false}
    className={clsx(styles.link, className)}
    iconConfig={ICON_CONFIG}
  />
);
