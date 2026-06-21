import { renderHook } from '@testing-library/react';
import { CASHING_PERIOD } from '../../constants';
import { useCacheLoad } from './index';

describe('useCacheLoad', () => {
  let action: jest.Mock;

  beforeEach(() => {
    action = jest.fn();
    jest.spyOn(Date, 'now').mockReturnValue(1_000_000);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('call action when dataMustBeLoaded is true', () => {
    renderHook(() => {
      useCacheLoad({
        dataMustBeLoaded: true,
        dataCachingTime: 0,
        action
      });
    });

    expect(action).toHaveBeenCalledTimes(1);
  });

  it('dont call action when dataMustBeLoaded is false and cache is valid', () => {
    const expiredCacheTime = Date.now() - CASHING_PERIOD - 1;

    renderHook(() => {
      useCacheLoad({
        dataMustBeLoaded: false,
        dataCachingTime: expiredCacheTime,
        action
      });
    });

    expect(action).toHaveBeenCalledTimes(1);
  });

  it('dont call action when dataMustBeLoaded is false and cache is expired', () => {
    const validCacheTime = Date.now() - CASHING_PERIOD + 1;

    renderHook(() => {
      useCacheLoad({
        dataMustBeLoaded: false,
        dataCachingTime: validCacheTime,
        action
      });
    });

    expect(action).not.toHaveBeenCalled();
  });
});
