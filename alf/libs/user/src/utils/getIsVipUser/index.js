import { USER_VIP_STATUSES } from '../../constants';

export const getIsVipUser = (accountStatuses = {}) => {
  const userVipStatuses = Object.values(USER_VIP_STATUSES);

  return Boolean(userVipStatuses.find((status) => accountStatuses[status]));
};
