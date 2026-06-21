import { Button } from '@alf/uikit';
import { LocalizedLink } from '@namespace/i18n';

import styles from './index.module.css';

export const HistoryButton = ({
  link,
  title
}: {
  link: string;
  title: string;
}) => (
  <Button
    size="m"
    component={LocalizedLink}
    to={link}
    actionType="color3"
    intent="quaternary"
    data-role="funds-bonus-history-button"
    className={styles.historyButton}
  >
    {title}
  </Button>
);
