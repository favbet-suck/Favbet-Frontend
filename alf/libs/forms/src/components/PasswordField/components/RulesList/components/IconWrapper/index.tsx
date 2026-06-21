import { ReactElement } from 'react';
import { RULE_STATES } from '../../constants';
import { RuleState } from '../../types';
import { IconWrapperDefault } from '../IconWrapperDefault';
import { IconWrapperError } from '../IconWrapperError';
import { IconWrapperSuccess } from '../IconWrapperSuccess';

const getTag = (state: RuleState) => {
  switch (state) {
    case RULE_STATES.default:
      return IconWrapperDefault;

    case RULE_STATES.success:
      return IconWrapperSuccess;

    default:
      return IconWrapperError;
  }
};

export const IconWrapper = ({
  type,
  ...props
}: {
  type: RuleState;
  index: number;
}): ReactElement => {
  const IconWrapperTag = getTag(type);

  return <IconWrapperTag {...props} />;
};
