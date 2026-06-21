import { REGISTER_STEPS_TYPES } from '@namespace/auth';
import SecretQuestions from './SecretQuestion';

export const registerStepsMap = {
  [REGISTER_STEPS_TYPES.SECRET_QUESTION]: SecretQuestions
};
