import { Footer as CoreFooter } from '@namespace/layout';

import styles from './index.module.css';

export default (props) => (
  <CoreFooter
    {...props}
    classNames={{
      row: styles.rowClassName
    }}
  />
);
