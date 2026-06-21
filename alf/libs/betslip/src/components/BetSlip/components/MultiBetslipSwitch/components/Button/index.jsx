import { Box } from '@alf/uikit';

import styles from './index.module.css';

export default ({
  onClick,
  value,
  nonEmpty,
  active,
  disabled,
  'data-role': dataRole
}) => (
  <Box
    align="center"
    justify="center"
    onClick={onClick}
    disabled={disabled}
    className={`${styles.button} ${nonEmpty ? styles.nonEmpty : ''} ${
      active ? styles.active : ''
    }`}
    data-role={dataRole}
  >
    {value}
  </Box>
);
