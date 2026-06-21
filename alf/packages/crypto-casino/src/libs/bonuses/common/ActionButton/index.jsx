import { Button } from '@alf/uikit';

import styles from './index.module.css';

const defaultActionTypes = {
  inProgress: 'color1',
  available: 'color1',
  new: 'color1',
  completed: 'color3',
  expired: 'color3',
  proposed: 'color2',
  offer: 'color1'
};

export const ActionButton = ({
  status,
  onClick,
  title = '',
  className = '',
  isActivation = false,
  isRequestProcessing = false,
  fullWidth,
  actionType,
  intent = 'primary'
}) => (
  <Button
    fullWidth={fullWidth}
    intent={intent}
    actionType={actionType || defaultActionTypes[status]}
    size="m"
    className={`${styles.button} ${className}`}
    onClick={onClick}
    processing={isActivation}
    disabled={isActivation || isRequestProcessing}
  >
    {title}
  </Button>
);
