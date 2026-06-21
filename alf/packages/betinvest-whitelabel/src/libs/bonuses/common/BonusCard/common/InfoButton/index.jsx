import clsx from 'clsx';
import { Button } from '@alf/uikit';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const InfoButton = ({ onClick = () => {} }) => {
  return (
    <Button
      intent="quaternary"
      onClick={onClick}
      actionType="color2"
      size="m"
      className={clsx(styles.infoButton)}
    >
      <Icon
        size="l"
        color="accent_color_6"
        name="icons/general/state/info-stroke"
      />
    </Button>
  );
};
