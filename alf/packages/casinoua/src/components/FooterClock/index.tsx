import { FooterClock as CoreFooterClock } from '@namespace/layout';

import styles from './index.module.css';

const FooterClock = () => (
  <CoreFooterClock
    classNames={{
      customClockWrapper: styles.clockWrapper
    }}
  />
);

export default FooterClock;
