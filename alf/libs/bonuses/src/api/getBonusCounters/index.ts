import { bonusTypesToCountersData } from './utils/bonusTypesToCountersData';
import { collectBonusCountersRequests } from './utils/collectBonusCountersRequests';
import { createSummedCounters } from './utils/createSummedCounters';
import { groupTypes } from './utils/groupTypes';

const getBonusCounters = async ({ bonusTypes }: { bonusTypes: string[] }) => {
  const groupedBonusTypes = groupTypes(bonusTypes);

  const bonusesCountsResponse = await Promise.all(
    collectBonusCountersRequests(groupedBonusTypes)
  );

  const newCounters = bonusTypesToCountersData(
    groupedBonusTypes,
    bonusesCountsResponse
  );

  const result = createSummedCounters(newCounters, bonusTypes);

  return result;
};

export default getBonusCounters;
