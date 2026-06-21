import { FooterMenu as CoreFooterMenu } from '@namespace/layout';

import styles from './index.module.css';

export const FooterMenu = ({ id }) => (
  <CoreFooterMenu
    classNames={{
      containerClass: styles.nav,
      itemClass: styles.navItem,
      linkClass: styles.navLink,
      activeLinkClass: styles.navActiveLink
    }}
    id={id}
  />
);
