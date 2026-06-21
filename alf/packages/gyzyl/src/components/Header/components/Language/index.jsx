import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { Language as CoreLanguage } from '@namespace/layout';

import styles from './index.module.css';

const Language = ({ id }) => {
  const { isDesktop } = useDeviceStore();

  return isDesktop ? (
    <Box className={styles.languageWrapper}>
      <CoreLanguage id={id} />
    </Box>
  ) : (
    <CoreLanguage id={id} isFooter={!isDesktop} />
  );
};

export default Language;
