import { isEmpty } from 'lodash-es';
import { LOG_ACTIONS, logNewRelicAction } from '@namespace/analytics';
import { setCookie } from '@namespace/helpers';
import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { getSegmentsList } from '../api/getSegmentsList';
import { FE_TEST_COOKIE } from '../constants';
import getFETest from '../utils/getFETest';
import getFETests from '../utils/getFETests';
import getFETestsFromCookie from '../utils/getFETestsFromCookie';
import { useABTestStore } from './store';
import { ABTests, ABTestState, FETestConfig, FETestsInitConfig } from './types';

export const actionsCreator = ({ setState }: BaseStore<ABTestState>) => ({
  INIT_FE_TESTS: (config: FETestsInitConfig) => {
    const prevABTests = getFETestsFromCookie();
    const { feTests, newTests } = getFETests(config, prevABTests);

    if (!isEmpty(feTests)) {
      setState({ feTests });

      if (!isEmpty(newTests)) {
        logNewRelicAction(LOG_ACTIONS.INIT_FE_TEST, newTests, {
          sendFETests: false
        });
      }

      try {
        setCookie(FE_TEST_COOKIE, JSON.stringify(feTests), { expires: 365 });
      } catch (e) {
        console.warn(e);
      }
    }
  },
  ADD_FE_TEST: (newFETest: FETestConfig) => {
    const prevFETests = getFETestsFromCookie();
    const feTests = getFETest(newFETest, prevFETests) || {};

    try {
      setCookie(FE_TEST_COOKIE, JSON.stringify(feTests), { expires: 365 });
    } catch (e) {
      console.warn(e);
    }

    setState({ feTests });

    return Object.values(feTests)[0];
  },
  FETCH_AB_SEGMENTS: async () => {
    const fetchedABSegments = await getSegmentsList();
    const abSegments =
      fetchedABSegments?.items?.map((item) => item.segmentId) || [];

    setState({ abSegments, isSegmentsLoaded: true });

    return abSegments;
  },
  SET_AB_TEST: (abTests: ABTests) => {
    setState({ abTests });
  }
});

export const abTestActions = makeActions(actionsCreator, useABTestStore);
