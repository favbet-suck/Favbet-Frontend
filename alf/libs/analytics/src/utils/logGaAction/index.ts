import { useABTestStore } from '@namespace/ab-test/src/store';
import { ActionAttributes } from '../types';

const logGaAction = (
  actionName: string,
  attributes: ActionAttributes,
  options: { sendFETests?: boolean; sendABTests?: boolean } = {
    sendFETests: true,
    sendABTests: true
  }
) => {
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

  if (window.dataLayer) {
    window.dataLayer.push({
      event: actionName,
      ...attributes,
      ...((sendFETests && feTests) || {}),
      ...(abTestObj || {})
    });
  } else if (
    process.env.NODE_ENV !== 'development' ||
    process.env.TURN_ANALYTIC_LIBS_ON === 'true'
  ) {
    console.error('no dataLayer in window');
  }
};

export default logGaAction;
