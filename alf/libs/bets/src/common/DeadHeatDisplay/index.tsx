import { AText } from '@alf/uikit';
import { DeadHeatDisplayProps } from '../types';

import styles from './index.module.css';

export const DeadHeatDisplay = ({
  effectiveCoef,
  size = 'm'
}: DeadHeatDisplayProps) => {
  if (!(effectiveCoef > 1)) {
    return null;
  }

  return (
    <AText
      className={styles.container}
      breed="R"
      size={size}
      color="po_txt_color_3"
    >
      {`(DH ${effectiveCoef})`}
    </AText>
  );
};
