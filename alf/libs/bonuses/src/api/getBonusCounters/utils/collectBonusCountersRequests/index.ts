import {
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES
} from '../../../../constants';
import { getJackpotsBonusesCount } from '../../../bonusesCount';
import { getBffBonusesCount } from '../../../getBffBonusesCount';
import { getBsBonusesCount } from '../../../getBsBonusesCount';
import { GroupType } from '../../types';
import { accountingBonusesCountResponse } from '../accountingBonusesCountResponse';

const bonusTypeToServiceMap = {
  [OTHER_BONUS_TYPES.JACKPOT_WINS]: () => getJackpotsBonusesCount(),
  [BONUS_SYSTEM_BONUS_TYPE]: () => getBsBonusesCount(),
  [OTHER_BONUS_TYPES.ALL_TYPES_BONUSES]: () => getBffBonusesCount()
};

export const collectBonusCountersRequests = (types: GroupType[]) => {
  const result = types.reduce<Promise<number | number[]>[]>((acc, i) => {
    const key = typeof i === 'object' ? i.value : i;

    let props;

    if (typeof i === 'object' && i.types) {
      props = {
        types: i.types
      };
    }

    const makeServiceFn = bonusTypeToServiceMap[key];
    const serviceFn = props
      ? accountingBonusesCountResponse(props)
      : makeServiceFn();

    return [...acc, serviceFn];
  }, []);

  return result;
};
