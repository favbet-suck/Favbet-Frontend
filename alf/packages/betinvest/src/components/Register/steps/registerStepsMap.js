import { REGISTER_STEPS_TYPES } from '@namespace/auth';
import PersonalInfo from './PersonalInfo';

export const registerStepsMap = {
  [REGISTER_STEPS_TYPES.PERSONAL_INFO]: PersonalInfo
};
