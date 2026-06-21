import { ResponsibleGambling as CoreResponsibleGambling } from '@namespace/responsible-gambling';

import styles from './index.module.css';

const ResponsibleGambling = ({ id }) => (
  <CoreResponsibleGambling
    id={id}
    blockClassNames={{
      wrapperClassName: styles.blockWrapper,
      titleClassName: styles.blockTitle
    }}
    customClassName={styles.wrapper}
  />
);

export default ResponsibleGambling;
