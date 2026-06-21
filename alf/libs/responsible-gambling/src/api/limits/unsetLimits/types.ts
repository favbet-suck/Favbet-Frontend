import { REST_LIMIT_TYPE_VALUES } from '../../../types';

export type UnsetLimitsRecord = {
  type: REST_LIMIT_TYPE_VALUES;
  id?: number;
  reason?: string;
};
