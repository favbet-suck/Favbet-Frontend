import { Icon } from '@namespace/icons2';
import {
  BET_DETAILS_RESULT_COLOR,
  BET_DETAILS_RESULT_ICON
} from '../../../../../../constants';

type ResultIconProps = {
  eventResult: string;
  size?: string;
};

export const ResultIcon = ({ eventResult, size }: ResultIconProps) => {
  const resultKey = eventResult as keyof typeof BET_DETAILS_RESULT_COLOR;

  return (
    <Icon
      size={size}
      color={BET_DETAILS_RESULT_COLOR[resultKey]}
      name={`icons/general/state/${BET_DETAILS_RESULT_ICON[resultKey]}`}
      data-role="outcome-status-icon"
    />
  );
};
