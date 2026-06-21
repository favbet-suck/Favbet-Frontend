import { useMemo } from 'react';
import { Icon } from '@namespace/icons2';
import {
  BET_RESULT_STATUS,
  BET_RESULT_STATUS_ICON_FILL,
  BET_RESULT_STATUS_ICON_NAME
} from '../../constants';
import { StatusIconProps } from '../types';

export const StatusIcon = ({
  cardItemResult,
  className = '',
  isDisplayForUndefined = false,
  'data-role': dataRole = ''
}: StatusIconProps) => {
  const {
    WIN,
    HALF_WIN,
    LOSE,
    HALF_RETURN,
    UNDEFINED,
    RETURN,
    CASHOUT,
    BLOCKED
  } = BET_RESULT_STATUS;

  const iconResultName = useMemo(() => {
    switch (cardItemResult) {
      case WIN:
      case HALF_WIN:
        return BET_RESULT_STATUS_ICON_NAME.WIN;

      case LOSE:
      case HALF_RETURN: {
        return BET_RESULT_STATUS_ICON_NAME.LOSE;
      }

      case RETURN: {
        return BET_RESULT_STATUS_ICON_NAME.RETURN;
      }

      case UNDEFINED: {
        return isDisplayForUndefined
          ? BET_RESULT_STATUS_ICON_NAME.UNDEFINED
          : '';
      }

      case CASHOUT: {
        return BET_RESULT_STATUS_ICON_NAME.CASHOUT;
      }

      case BLOCKED: {
        return BET_RESULT_STATUS_ICON_NAME.BLOCKED;
      }

      default:
        return '';
    }
  }, [cardItemResult, isDisplayForUndefined]);

  if (!iconResultName) {
    return null;
  }

  return (
    <Icon
      name={`icons/general/state/${iconResultName}`}
      color={BET_RESULT_STATUS_ICON_FILL[iconResultName]}
      className={className}
      size="xs"
      data-role={dataRole}
    />
  );
};
