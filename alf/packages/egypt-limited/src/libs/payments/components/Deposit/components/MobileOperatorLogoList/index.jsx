import clsx from 'clsx';
import { Box } from '@alf/uikit';

import styles from './index.module.css';

export const MobileOperatorLogoList = ({ className, iconsList = [] }) => (
  <Box gap="xs" className={clsx(className, styles.list)}>
    {iconsList.map(({ icon, name }) => (
      <img key={name} src={icon} alt={name} className={styles.icon} />
    ))}
  </Box>
);
