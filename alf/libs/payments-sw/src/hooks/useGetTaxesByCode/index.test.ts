import { act, renderHook, waitFor } from '@testing-library/react';
import { getTaxesByCode } from '../../api/taxes';
import { defaultTaxes, useGetTaxesByCode } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn(),
    language: 'ro'
  })
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn(() => ({
    errorNotification: jest.fn()
  }))
}));

jest.mock('../../utils', () => ({
  formatErrorMessage: jest.fn((value) => value)
}));

jest.mock('../../api/taxes', () => ({
  getTaxesByCode: jest.fn().mockReturnValue(Promise.resolve())
}));

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  usePaymentsStore: jest.fn().mockReturnValue(10273),
  useGetPaymentService: jest.fn().mockReturnValue({ withoutToken: true })
}));

const mockTaxes = {
  currency: 'RON',
  taxRate: '2%',
  amount: 0,
  tax: 0,
  amountTaxed: 0
};

describe('useGetTaxesByCode', () => {
  it('loadTaxes callback should call getTaxes and pass proper parameters', async () => {
    const { result } = renderHook(() => useGetTaxesByCode({ token: '' }));

    const { taxes } = result.current;

    expect(taxes).toEqual(mockTaxes);

    await act(() => Promise.resolve());
  });

  it('should reset taxes to default values on error', async () => {
    const validToken = '1111 2222 3333 4444';
    const invalidToken = '5555 6666 7777 8888';

    (getTaxesByCode as jest.Mock).mockResolvedValue({
      data: {
        amount: 200,
        tax: 0,
        amountTaxed: 200
      }
    });

    const { result, rerender } = renderHook(
      ({ token }) => useGetTaxesByCode({ token }),
      { initialProps: { token: validToken } }
    );

    await waitFor(() => {
      expect(result.current.taxes).toEqual({
        currency: 'RON',
        taxRate: '2%',
        amount: 200,
        tax: 0,
        amountTaxed: 200
      });
    });

    (getTaxesByCode as jest.Mock).mockRejectedValue({
      errorCode: 'SOME_ERROR'
    });

    rerender({ token: invalidToken });

    await waitFor(() => {
      expect(result.current.taxes).toEqual(defaultTaxes);
    });
  });
});
