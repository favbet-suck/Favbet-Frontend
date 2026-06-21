import { Button } from '@alf/uikit';
import { LocalizedLink } from '@namespace/i18n';

import styles from './index.module.css';

export const EmptyStateLink = ({ to, children }) => (
  <LocalizedLink to={to} className={styles.button}>
    <Button size="l" actionType="color2">
      {children}
    </Button>
  </LocalizedLink>
);
