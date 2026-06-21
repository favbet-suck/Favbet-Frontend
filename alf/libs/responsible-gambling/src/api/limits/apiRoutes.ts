import { ENDPOINTS } from '@namespace/endpoints';

export const apiRoutes = {
  setLimits: () => ENDPOINTS.CASINO.RESPONSIBLE_GAMBLING.SET_LIMITS,
  getLimits: () => ENDPOINTS.CASINO.RESPONSIBLE_GAMBLING.GET_LIMITS,
  unsetLimits: () => ENDPOINTS.CASINO.RESPONSIBLE_GAMBLING.UNSET_LIMITS
};
