import { renderHook } from '@testing-library/react';
import { useBalanceBullet } from './index';

let mockBulletSubscribe: jest.Mock;
let mockBulletUnsubscribe: jest.Mock;
let mockSocketSubscribe: jest.Mock;
let mockSocketUnsubscribe: jest.Mock;

jest.mock('@namespace/user', () => ({
  PREWAGER_WALLET_PREFIX: 'MOCK_PREWAGER_WALLET_PREFIX'
}));

jest.mock('@namespace/socket', () => {
  mockBulletSubscribe = jest.fn();
  mockBulletUnsubscribe = jest.fn();
  mockSocketSubscribe = jest.fn();
  mockSocketUnsubscribe = jest.fn();

  return {
    bulletSubscribe: mockBulletSubscribe,
    bulletUnsubscribe: mockBulletUnsubscribe,
    socketSubscribe: mockSocketSubscribe,
    socketUnsubscribe: mockSocketUnsubscribe
  };
});

describe('useBalanceBullet', () => {
  it('should call bulletSubscribe method on hook init', () => {
    renderHook(() => useBalanceBullet());

    expect(mockBulletSubscribe).toHaveBeenCalledWith({
      callback: expect.anything(),
      name: 'ext_pay_sys',
      types: ['ext_pay_sys']
    });
  });

  it('should call socketSubscribe method on hook init', () => {
    renderHook(() => useBalanceBullet());

    expect(mockSocketSubscribe).toHaveBeenCalledWith({
      callback: expect.anything(),
      name: 'balance-bullet',
      types: ['deposit']
    });
  });

  it('should call socketUnsubscribe method on onmount', async () => {
    const { unmount } = renderHook(() => useBalanceBullet());

    await unmount();

    expect(mockSocketUnsubscribe).toHaveBeenCalledWith('balance-bullet');
  });

  it('should call bulletUnsubscribe method on onmount', async () => {
    const { unmount } = renderHook(() => useBalanceBullet());

    await unmount();

    expect(mockBulletUnsubscribe).toHaveBeenCalledWith('ext_pay_sys');
  });
});
