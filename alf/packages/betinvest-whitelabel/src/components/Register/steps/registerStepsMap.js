import { REGISTER_STEPS_TYPES } from '@namespace/auth';
import Single from './Single';

export const registerStepsMap = {
  [REGISTER_STEPS_TYPES.SINGLE]: Single
};
