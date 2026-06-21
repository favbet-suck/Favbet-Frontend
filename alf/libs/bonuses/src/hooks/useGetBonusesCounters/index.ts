import { useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { LIMIT_TYPES } from '@namespace/responsible-gambling/src/constants';
import useLimits from '@namespace/responsible-gambling/src/hooks/useLimits';
import {
  useAccountStatuses,
  userActions,
  useUserStore
} from '@namespace/user/src/store';
import getBonusCounters from '../../api/getBonusCounters';
import { OTHER_BONUS_TYPES } from '../../constants';

const { SET_COUNTERS } = userActions;

export const useGetBonusesCounters = (types: string[] = []) => {
  const {
    skipBonusesCountRequest = false,
    isShowSelfExcludedBlock = false,
    isMergedBonusesEnabled = false
  } = useOtherSettings();
  const [selfExclusion] = useLimits(LIMIT_TYPES.SELF_EXCLUSION);
  const userId = useUserStore('id');
  const { isBonusHunter } = useAccountStatuses();
  const isSelfExcludedUser = isShowSelfExcludedBlock && !isEmpty(selfExclusion);

  return useCallback(async () => {
    if (
      !skipBonusesCountRequest &&
      userId &&
      types.length &&
      !isBonusHunter &&
      !isSelfExcludedUser
    ) {
      const bonusCounters = await getBonusCounters({
        bonusTypes: isMergedBonusesEnabled
          ? [...types, OTHER_BONUS_TYPES.ALL_TYPES_BONUSES]
          : types
      });

      SET_COUNTERS(bonusCounters);
    }
  }, [
    userId,
    isBonusHunter,
    isMergedBonusesEnabled,
    isSelfExcludedUser,
    skipBonusesCountRequest,
    types
  ]);
};
