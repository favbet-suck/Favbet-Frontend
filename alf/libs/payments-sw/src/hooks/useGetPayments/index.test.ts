import { act, renderHook } from '@testing-library/react';
import { getPayments } from '../../api/config';
import { useGetPayments } from './index';

jest.mock('../../api/config', () => ({
  getPayments: jest
    .fn()
    .mockImplementation(() => Promise.resolve({ deposit: {}, withdraw: {} }))
}));

describe('useGetPayments', () => {
  it('should return payments object', async () => {
    renderHook(() => useGetPayments());

    expect(getPayments).toHaveBeenCalled();

    await act(() => Promise.resolve());
  });
});
