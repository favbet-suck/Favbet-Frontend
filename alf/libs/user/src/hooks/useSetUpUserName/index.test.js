import { act, renderHook } from '@testing-library/react';
import { useSetUpUserName } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useEffect: jest.fn((f) => f()),
  useState: jest.fn(() => [false, () => true])
}));

jest.mock('@namespace/socket', () => ({
  socketSend: jest.fn().mockResolvedValue({ data: {} })
}));

describe('useSetUpUserName', () => {
  it('should handle setup username', async () => {
    const { result } = renderHook(() => useSetUpUserName());

    const credentials = {
      login: 'oldLogin',
      password: 'password',
      newLogin: 'newLogin'
    };

    act(() => {
      result.current.setCredentials(credentials);
    });

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.success).toBe(false);
    expect(result.current.error).toBe(false);
  });
});
