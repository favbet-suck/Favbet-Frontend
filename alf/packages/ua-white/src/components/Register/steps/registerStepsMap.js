import { REGISTER_STEPS_TYPES } from '@namespace/auth';
import { REGISTER_COMPONENTS_TYPES } from '../constants';
import { AuthViaSocial } from './components/AuthViaSocial';
import Single from './Single';

export const registerStepsMap = {
  [REGISTER_STEPS_TYPES.SINGLE]: Single,
  [REGISTER_COMPONENTS_TYPES.AUTH_VIA_SOCIAL]: AuthViaSocial
};
