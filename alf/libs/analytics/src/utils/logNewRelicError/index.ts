import { ActionAttributes } from '../types';

const logNewRelicError = (
  error: unknown,
  actionName: string,
  attributes: ActionAttributes
) => {
  if (window.newrelic && window.newrelic.noticeError) {
    const newAttributes = { actionName, ...attributes };
    try {
      window.newrelic.noticeError(error, newAttributes);
    } catch {
      console.error('newrelic noticeError exception');
    }
  } else if (
    process.env.NODE_ENV !== 'development' ||
    process.env.TURN_ANALYTIC_LIBS_ON === 'true'
  ) {
    console.error('no newrelic in window');
  }
};

export default logNewRelicError;
