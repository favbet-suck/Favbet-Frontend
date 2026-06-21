import { isEmpty } from 'lodash-es';
import { LOG_ACTIONS, logNewRelicAction } from '@namespace/analytics';
import { setCookie } from '@namespace/helpers';
import type { BaseStore } from '@namespace/helpers-store';
import { getSegmentsList } from '../api/getSegmentsList';
import { FE_TEST_COOKIE } from '../constants';
import getFETest from '../utils/getFETest';
import getFETests from '../utils/getFETests';
import getFETestsFromCookie from '../utils/getFETestsFromCookie';
import { actionsCreator } from './actions';
import type { ABTestState } from './types';

jest.mock('lodash-es', () => ({ isEmpty: jest.fn() }));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: { INIT_FE_TESTS: 'INIT_FE_TESTS' },
  logNewRelicAction: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  setCookie: jest.fn()
}));

jest.mock('../api/getSegmentsList', () => ({
  getSegmentsList: jest.fn()
}));

jest.mock('../utils/getFETest', () => jest.fn());
jest.mock('../utils/getFETests', () => jest.fn());
jest.mock('../utils/getFETestsFromCookie', () => jest.fn());

const mockSetState = jest.fn();
const actions = actionsCreator({
  setState: mockSetState
} as unknown as BaseStore<ABTestState>);

describe('actionsCreator', () => {
  const mockedIsEmpty = isEmpty as jest.MockedFunction<typeof isEmpty>;
  mockedIsEmpty.mockImplementation((obj) => {
    if (obj && typeof obj === 'object' && 'test-betslip-button' in obj) {
      return false;
    }
    return Object.keys(obj || {}).length === 0;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const config = [
    {
      name: 'test-betslip-button',
      options: [
        {
          name: 'variant-a',
          percent: 95
        },
        {
          name: 'variant-b',
          percent: 5
        }
      ],
      isAddOnPageInit: false
    }
  ];

  describe('INIT_FE_TESTS', () => {
    it('should initialize AB tests and set cookie', () => {
      const prevFETests = { 'abtest-test': 'variant-b' };
      const feTests = { 'test-betslip-button': 'variant-a' };
      const newTests = { 'test-betslip-button': 'variant-a' };

      (getFETestsFromCookie as jest.Mock).mockReturnValue(prevFETests);
      (getFETests as jest.Mock).mockReturnValue({ feTests, newTests });

      actions.INIT_FE_TESTS(config);

      expect(getFETestsFromCookie).toHaveBeenCalled();
      expect(getFETests).toHaveBeenCalledWith(config, prevFETests);
      expect(mockSetState).toHaveBeenCalledWith({
        feTests: { ...window.FE_TESTS, ...feTests }
      });
      expect(logNewRelicAction).toHaveBeenCalledWith(
        LOG_ACTIONS.INIT_FE_TEST,
        newTests,
        { sendFETests: false }
      );
      expect(setCookie).toHaveBeenCalledWith(
        FE_TEST_COOKIE,
        JSON.stringify({ ...window.FE_TESTS, ...feTests }),
        { expires: 365 }
      );
    });

    it('should handle errors when setting cookie', () => {
      const mockedSetCookie = setCookie as jest.MockedFunction<
        typeof setCookie
      >;
      mockedSetCookie.mockImplementation(() => {
        throw new Error('error');
      });

      const abTests = { 'test-betslip-button': 'variant-a' };

      (getFETestsFromCookie as jest.Mock).mockReturnValue({});
      (getFETests as jest.Mock).mockReturnValue({ abTests, newTests: {} });

      expect(() => actions.INIT_FE_TESTS(config)).not.toThrow();
    });
  });

  describe('ADD_FE_TEST', () => {
    it('should add a new AB test and set cookie', () => {
      const prevFETests = {
        name: 'ab_deposit_test',
        options: [
          {
            name: 'variant-a',
            percent: 50
          },
          {
            name: 'variant-b',
            percent: 50
          }
        ],
        isAddOnPageInit: true
      };
      const feTest = { 'test-betslip-button': 'variant-a' };
      const newFETest = {
        name: 'ab_deposit_pop-up',
        options: [
          {
            name: 'variant-a',
            percent: 33.33
          },
          {
            name: 'variant-b',
            percent: 33.33
          },
          {
            name: 'variant-c',
            percent: 33.33
          }
        ],
        isAddOnPageInit: true
      };

      (getFETestsFromCookie as jest.Mock).mockReturnValue(prevFETests);
      (getFETest as jest.Mock).mockReturnValue(feTest);

      const result = actions.ADD_FE_TEST(newFETest);

      expect(getFETestsFromCookie).toHaveBeenCalled();
      expect(getFETest).toHaveBeenCalledWith(newFETest, prevFETests);
      expect(mockSetState).toHaveBeenCalledWith({
        feTests: { ...window.FE_TESTS, ...feTest }
      });
      expect(setCookie).toHaveBeenCalledWith(
        FE_TEST_COOKIE,
        JSON.stringify({ ...window.FE_TESTS, ...feTest }),
        { expires: 365 }
      );
      expect(result).toEqual(Object.values(feTest)[0]);
    });
  });

  describe('FETCH_AB_SEGMENTS', () => {
    it('should fetch AB segments and update state', async () => {
      const fetchedABSegments = {
        items: [{ segmentId: 137 }, { segmentId: 138 }]
      };
      (getSegmentsList as jest.Mock).mockReturnValue(fetchedABSegments);

      const result = await actions.FETCH_AB_SEGMENTS();

      expect(getSegmentsList).toHaveBeenCalled();
      expect(mockSetState).toHaveBeenCalledWith({
        abSegments: [137, 138],
        isSegmentsLoaded: true
      });
      expect(result).toEqual([137, 138]);
    });

    describe('SET_AB_TEST', () => {
      it('should update segmentsAbTests in the state', () => {
        const abTests = [
          {
            name: 'ab-test-open-lobby',
            group: 'ab_group_4'
          }
        ];

        actions.SET_AB_TEST(abTests);

        expect(mockSetState).toHaveBeenCalledWith({
          abTests
        });
      });
    });
  });
});
