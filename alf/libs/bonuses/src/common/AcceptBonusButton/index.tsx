import { MouseEvent } from 'react';
import { Button, ButtonActionTypes, ButtonIndents } from '@alf/uikit';

import styles from './index.module.css';

const defaultActionTypes: Record<string, ButtonActionTypes> = {
  inProgress: 'color2',
  available: 'color5',
  new: 'color1',
  completed: 'color3',
  expired: 'color3',
  proposed: 'color2',
  offer: 'color2',
  wagering: 'color2',
  spinning: 'color2'
};

export const AcceptBonusButton = ({
  status,
  onClick,
  title = '',
  className = '',
  isActivation = false,
  isRequestProcessing = false,
  fullWidth,
  actionType,
  intent = 'primary'
}: {
  status: string;
  onClick: (e: MouseEvent) => Promise<void> | void;
  title: string;
  className?: string;
  isActivation?: boolean;
  isRequestProcessing: boolean;
  fullWidth?: boolean;
  actionType?: ButtonActionTypes;
  intent?: ButtonIndents;
}) => (
  <Button
    fullWidth={fullWidth}
    intent={intent}
    actionType={actionType || defaultActionTypes[status]}
    size="l"
    className={`${styles.button} ${className}`}
    onClick={onClick}
    processing={isActivation}
    disabled={isActivation || isRequestProcessing}
    data-testid="bonus-action-button"
    data-role="action-button"
  >
    {title}
  </Button>
);
