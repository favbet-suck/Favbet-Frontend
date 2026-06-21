import { Button } from '@alf/uikit';
import { LocalizedLink } from '@namespace/i18n';

import styles from './index.module.css';

export const MoreBonusesButton = ({
  link,
  title,
  onClick
}: {
  link: string;
  title: string;
  onClick?: () => void;
}) => (
  <Button
    size="m"
    actionType="color2"
    component={LocalizedLink}
    to={link}
    onClick={onClick}
    data-role="funds-bonus-more-bonuses-button"
    fullWidth={true}
    className={styles.moreBonusesButton}
  >
    {title}
  </Button>
);
