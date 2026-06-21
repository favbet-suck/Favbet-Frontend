import { Box } from '@alf/uikit';
import { PageSubmenu as CorePageSubmenu } from '@namespace/account';

import styles from './index.module.css';

const PageSubmenu = ({ id }: { id: string }) => (
  <Box className={styles.pageSubmenuWrapper}>
    <CorePageSubmenu
      id={id}
      classNames={{
        customActiveClassName: styles.active,
        tabsWrapper: styles.tabsWrapper,
        tabClassName: styles.tabClassName,
        tabLinkClassName: styles.tabLinkClassName,
        tabTextClassName: styles.tabTextClassName
      }}
    />
  </Box>
);

export default PageSubmenu;
