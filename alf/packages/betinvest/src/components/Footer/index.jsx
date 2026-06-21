import { Footer as CoreFooter } from '@namespace/layout';

import styles from './index.module.css';

const classNames = {
  containerWrapper: styles.containerWrapper
};

const Footer = (props) => (
  <div className={styles.footerWrapper}>
    <CoreFooter {...props} classNames={classNames} />
  </div>
);

export default Footer;
