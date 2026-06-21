import { renderHook } from '@testing-library/react';
import { useDefineDepositPath } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useCallback: jest.fn((val) => val),
  useEffect: jest.fn((f) => f()),
  useContext: jest
    .fn()
    .mockReturnValue([{ wallets: [{ paymentInstrumentId: 1 }, 'test'] }, []])
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    wallets: '/test',
    createWallet: 'test'
  })
}));

describe('user/src/hooks/useDefineDepositPath', () => {
  it('test useDefineDepositPath', async () => {
    const { result } = renderHook(() => useDefineDepositPath());

    expect(result.current).toEqual('/test');
  });
});
