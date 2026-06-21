import clsx from 'clsx';
import { Button } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const InfoButton = ({ className, onClick = () => {} }) => {
  return (
    <Button
      intent="quaternary"
      onClick={onClick}
      actionType="color2"
      size="m"
      className={clsx(styles.infoButton, className)}
    >
      <Icon size="m" color="txt_color_7" name="icons/general/state/info" />
    </Button>
  );
};
