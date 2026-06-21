import { MobileAppBanner as CoreMobileAppBanner } from '@namespace/native-app';

import styles from './index.module.css';

const MobileAppBanner = (props) => {
  return (
    <CoreMobileAppBanner
      {...props}
      classNames={{
        containerClassName: styles.container,
        firstTextClassName: styles.firstTextClassName,
        secondTextClassName: styles.secondTextClassName
      }}
      buttonConfig={{ type: 'primary', actionType: 'color4' }}
    />
  );
};

export default MobileAppBanner;
