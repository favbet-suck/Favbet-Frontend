import { OptimoveActionBody, OptimoveEventType } from '../types';

export const logOptimove = (
  action: OptimoveEventType,
  body?: OptimoveActionBody,
  callback?: () => void,
  id?: string // field representing user id, may be blank if guest user
) => {
  if (window.optimoveSDK?.API?.reportEvent) {
    try {
      window.optimoveSDK.API.reportEvent(action, body, callback, id);
    } catch (e) {
      console.error('Optimove SDK reportEvent exception', e);
    }
  } else if (
    process.env.NODE_ENV !== 'development' ||
    process.env.TURN_ANALYTIC_LIBS_ON === 'true'
  ) {
    console.error('no optimove in window');
  }
};
