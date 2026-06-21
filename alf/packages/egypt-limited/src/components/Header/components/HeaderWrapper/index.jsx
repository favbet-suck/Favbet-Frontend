import { HeaderWrapper as CommonHeaderWrapper } from '@namespace/layout';

import styles from './index.module.css';

const HeaderWrapper = (props) => (
  <CommonHeaderWrapper
    {...props}
    classNames={{
      wrapperClass: styles.wrapper,
      leftColClass: styles.leftMenuClassName,
      rightColClass: styles.rightMenuClassName
    }}
  />
);

export default HeaderWrapper;
