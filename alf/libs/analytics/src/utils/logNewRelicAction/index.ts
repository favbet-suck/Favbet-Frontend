import { useABTestStore } from '@namespace/ab-test/src/store';
import { ActionAttributes } from '../types';

export const logNewRelicAction = (
  actionName: string,
  attributes: ActionAttributes,
  options: { sendFETests?: boolean; sendABTests?: boolean } = {
    sendFETests: true,
    sendABTests: true
  }
): void => {
  const { sendFETests = true, sendABTests = true } = options;
  const { abTests, feTests } = useABTestStore.getState();

  const abTestObj =
    sendABTests && abTests.length > 0
      ? abTests.reduce(
          (acc, { name, group }) => {
            acc[name] = group;
            return acc;
          },
          {} as Record<string, string>
        )
      : undefined;

  if (window.newrelic && window.newrelic.addPageAction) {
    try {
      window.newrelic.addPageAction(actionName, {
        ...attributes,
        ...((sendFETests && feTests) || {}),
        ...(abTestObj || {})
      });
    } catch {
      console.error('newrelic addPageAction exception');
    }
  } else if (
    process.env.NODE_ENV !== 'development' ||
    process.env.TURN_ANALYTIC_LIBS_ON === 'true'
  ) {
    console.error('no newrelic in window');
  }
};
