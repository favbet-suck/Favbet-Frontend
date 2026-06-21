import { FooterMenu as CoreFooterMenu } from '@namespace/layout';

import styles from './index.module.css';

export default ({ id }) => (
  <CoreFooterMenu
    classNames={{
      collapsibleMenuClassNames: {
        containerClass: styles.collapsibleMenuContainerClass
      }
    }}
    id={id}
  />
);
