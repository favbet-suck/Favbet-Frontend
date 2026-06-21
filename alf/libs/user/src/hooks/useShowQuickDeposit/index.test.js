import { renderHook } from '@testing-library/react';
import { useShowQuickDeposit } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [[], {}]),
  useEffect: jest.fn((f) => f()),
  useCallback: jest.fn((f) => f())
}));

// todo write proper tests
xdescribe('user/src/hooks/useShowQuickDeposit', () => {
  it('test useShowQuickDeposit', async () => {
    const { result } = renderHook(() => useShowQuickDeposit());

    expect(result.current).toEqual({
      isShowQuickDeposit: undefined,
      toggleQuickDeposit: undefined
    });
  });
});
