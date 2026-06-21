import { FC, MouseEvent } from 'react';
import { Button } from '@alf/uikit';
import { ActionTypes, Indents } from '../../types';

import styles from './index.module.css';

const defaultActionTypes: Record<string, ActionTypes> = {
  inProgress: 'color1',
  available: 'color1',
  new: 'color1',
  completed: 'color3',
  expired: 'color3',
  proposed: 'color2',
  offer: 'color1',
  wagering: 'color2',
  spinning: 'color2'
};

type ActionButtonType = {
  status: string;
  onClick: (e: MouseEvent) => void;
  title: string;
  className?: string;
  isActivation?: boolean;
  isRequestProcessing: boolean;
  fullWidth: boolean;
  actionType: ActionTypes;
  intent: Indents;
};

export const ActionButton: FC<ActionButtonType> = ({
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
    size="l"
    className={`${styles.button} ${className}`}
    onClick={onClick}
    processing={isActivation}
    disabled={isActivation || isRequestProcessing}
  >
    {title}
  </Button>
);
