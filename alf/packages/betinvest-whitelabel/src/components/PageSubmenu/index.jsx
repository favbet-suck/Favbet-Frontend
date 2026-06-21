import { PageSubmenu as CorePageSubmenu } from '@namespace/account';

import styles from './index.module.css';

const PageSubmenu = ({ id }) => (
  <CorePageSubmenu
    id={id}
    classNames={{
      customActiveClassName: styles.active,
      tabLinkClassName: styles.tabLinkClassName,
      tabsWrapper: styles.tabsWrapper,
      tabClassName: styles.tabClassName
    }}
  />
);

export default PageSubmenu;
