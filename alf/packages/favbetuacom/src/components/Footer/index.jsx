import { Footer as CoreFooter } from '@namespace/layout';

import styles from './index.module.css';

const Footer = (props) => (
  <CoreFooter
    {...props}
    classNames={{
      row: styles.row
    }}
  />
);

export default Footer;
