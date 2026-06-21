import { renderHook } from '@testing-library/react';
import useCustomError from './index';

describe('forms/hooks/useCustomError', () => {
  it('useLocation should return empty errorMessage if !customError', async () => {
    const { result } = renderHook(() => useCustomError());
    result.current.customErrorHandler();
    expect(result.current.errorMessage).toBe('');
  });

  it('useLocation should return errorMessage="test" if customError="test"', async () => {
    const { result } = renderHook(() => useCustomError('test'));
    expect(result.current.errorMessage).toBe('test');
    result.current.customErrorHandler();
  });
});
