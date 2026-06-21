import { FooterMenu as CoreFooterMenu } from '@namespace/layout';

import styles from './index.module.css';

export default ({ id }: { id: string }) => (
  <CoreFooterMenu
    collapsibleIconSize="s"
    displayMoreIcon="icons/general/down"
    displayLessIcon="icons/general/up"
    classNames={{
      containerClass: styles.containerCustom,
      collapsibleMenuClassNames: {
        titleClass: styles.titleClass,
        containerClass: styles.containerClassName,
        linkCustomClass: styles.linkClassCustom,
        linkClass: styles.linkClassCustom
      }
    }}
    id={id}
  />
);
