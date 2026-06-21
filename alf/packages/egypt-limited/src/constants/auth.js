export const AUTH_METHOD_TYPES = {
  EMAIL: 'email',
  PHONE: 'phone'
};

export const AUTH_METHOD_STEP_TYPES = ['emailSteps', 'phoneSteps'];

export const DEFAULT_AUTH_METHOD = AUTH_METHOD_TYPES.EMAIL;
export const AUTH_METHODS = {
  [AUTH_METHOD_TYPES.EMAIL]: 0,
  [AUTH_METHOD_TYPES.PHONE]: 1
};
