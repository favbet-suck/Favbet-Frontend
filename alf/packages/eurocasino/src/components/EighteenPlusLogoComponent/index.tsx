import { Box } from '@alf/uikit';

import styles from './index.module.css';

const EighteenPlusLogoComponent = () => {
  return (
    <Box className={styles.eighteenPlusLogo}>
      <img
        src="/minio/login/eighteen-plus-info/eighteen-plus.png"
        height="24px"
        alt="eighteen-plus"
      />
    </Box>
  );
};

export default EighteenPlusLogoComponent;
