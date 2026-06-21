import { Box } from '@alf/uikit';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const MobileApps = () => {
  return (
    <Box className={styles.mobileAppsWrapper}>
      <Box className={styles.mobileApps} flexGrow={1}>
        <Box className={styles.appsList} flexGrow={1}>
          <Box className={styles.appImage}>
            <Image name="general/euroCasinoLogo" width={156} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default MobileApps;
