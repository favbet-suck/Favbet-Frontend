import { CoreDownloadPWABanner } from '@namespace/native-app';

import styles from './index.module.css';

export const DownloadPWABanner = (props) => {
  return (
    <CoreDownloadPWABanner
      classNames={{
        logoContainerClassName: styles.logoContainerCustom,
        containerClassName: styles.instructionsContainerCustom,
        contentContainerClassName: styles.instructionsContentCustom
      }}
      {...props}
    />
  );
};
