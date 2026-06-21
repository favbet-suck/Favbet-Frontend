import { ValueOf } from '@namespace/helpers';
import { BodyTypesByMainTypes } from './constants';

export type SetLimitsBodyType = ValueOf<typeof BodyTypesByMainTypes>;
export type SetLimitsBodyRecord = {
  type: SetLimitsBodyType;
  amount?: number;
  period?: number;
  reason?: string;
};
