import { renderHook } from '@testing-library/react';
import useIsMounted from './index';

describe('useIsMounted', () => {
  it('return true after component render', () => {
    const { result } = renderHook(useIsMounted);

    expect(result.current).toBe(true);
  });
});
