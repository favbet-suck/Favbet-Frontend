import { renderHook } from '@testing-library/react';
import { useBetslipStore } from '@namespace/betslip/src/store';
import { useIsComponentOnPage } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import useBetslipVisible from './index';
import { createMockBetData } from './mocks';

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: false
  }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn(() => [1, jest.fn()])
}));

jest.mock('@namespace/common', () => ({
  useIsComponentOnPage: jest.fn(),
  lazyComponent: () => {}
}));

useBetslipStore.setState({
  bets: [
    createMockBetData(2415),
    createMockBetData(23135),
    createMockBetData(5643235)
  ]
});

describe('useBetslipVisible', () => {
  it('returns number of bets', () => {
    useIsComponentOnPage.mockReturnValueOnce(true);

    const { result } = renderHook(() => useBetslipVisible());

    expect(result.current).toBe(3);
  });

  it('returns false when bet slip is not enabled', () => {
    useIsComponentOnPage.mockReturnValueOnce(false);

    const { result } = renderHook(() => useBetslipVisible());

    expect(result.current).toBe(false);
  });

  it('returns empty context', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });

    useIsComponentOnPage.mockReturnValueOnce(false);

    const { result } = renderHook(() => useBetslipVisible());

    expect(result.current).toBe(false);
  });
});
