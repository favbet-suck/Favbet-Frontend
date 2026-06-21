import { POTENTIAL_VIP_STATUSES, USER_VIP_STATUSES } from '../../constants';

export const normalizeVipStatuses = (
  accountStatus = [],
  existingVipStatuses = []
) => {
  const PREPARED_VIP_STATUSES = {
    ...USER_VIP_STATUSES,
    ...POTENTIAL_VIP_STATUSES
  };

  const VIP_STATUS_KEYS = Object.keys(PREPARED_VIP_STATUSES);

  const newStatuses = accountStatus.reduce(
    (memo, { alias, value }) =>
      VIP_STATUS_KEYS.includes(alias) && value === true
        ? [...memo, PREPARED_VIP_STATUSES[alias]]
        : memo,
    []
  );

  const merged = [...new Set([...existingVipStatuses, ...newStatuses])];

  return merged.length !== 0 ? merged : ['noneVip'];
};
