import { HeaderWrapper as CommonHeaderWrapper } from '@namespace/layout';

import styles from './index.module.css';

const HeaderWrapper = (props) => (
  <CommonHeaderWrapper
    {...props}
    leftMenuClassName={styles.leftMenuClassName}
    rightMenuClassName={styles.rightMenuClassName}
    className={styles.wrapper}
  />
);

export default HeaderWrapper;
