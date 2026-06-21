import { renderHook } from '@testing-library/react';
import { removeCookie } from '@namespace/helpers';
import { abTestActions } from '../../store';
import useInitFETests from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  removeCookie: jest.fn()
}));

jest.mock('../../store', () => ({
  abTestActions: {
    INIT_FE_TESTS: jest.fn()
  }
}));

describe('useInitFETests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call INIT_FE_TESTS if abTests is not empty', () => {
    const mockABTests = [
      {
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
      }
    ];

    renderHook(() => useInitFETests(mockABTests));

    expect(abTestActions.INIT_FE_TESTS).toHaveBeenCalledWith(mockABTests);
  });

  it('should call removeCookie if abTests is empty', () => {
    renderHook(() => useInitFETests([]));

    expect(removeCookie).toHaveBeenCalledWith('FE_TEST_COOKIE');
  });

  it('should not call INIT_FE_TESTS if abTests is undefined or empty', () => {
    renderHook(() => useInitFETests(undefined));

    expect(abTestActions.INIT_FE_TESTS).not.toHaveBeenCalled();
  });
});
