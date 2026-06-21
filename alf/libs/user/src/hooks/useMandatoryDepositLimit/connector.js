import { getThemesHook } from '@namespace/themes';
import { useMandatoryDepositLimit as useMandatoryDepositLimitDefault } from './index';

export const useMandatoryDepositLimit = getThemesHook(
  useMandatoryDepositLimitDefault,
  'useMandatoryDepositLimit'
);
