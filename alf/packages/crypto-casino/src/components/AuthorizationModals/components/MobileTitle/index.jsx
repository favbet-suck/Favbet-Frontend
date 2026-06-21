import clsx from 'clsx';
import { AText } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';

import styles from './index.module.css';

export const MobileTitle = ({ title, className = '' }) => {
  const { isDesktop } = useDeviceStore();

  if (isDesktop) {
    return null;
  }

  return (
    <AText
      className={clsx(styles.title, className)}
      size="xl"
      breed="BU"
      color="po_subheader_txt_color_1"
    >
      {title}
    </AText>
  );
};
