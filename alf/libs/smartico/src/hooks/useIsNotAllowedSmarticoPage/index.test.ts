import { useMatch } from 'react-router';
import { renderHook } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useIsNotAllowedSmarticoPage } from './index';

jest.mock('react-router', () => ({
  useMatch: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

describe('useIsNotAllowedSmarticoPage', () => {
  beforeEach(() => {
    (useGeneralRoutes as jest.Mock).mockReturnValue({
      gamePreview: '/preview',
      deposit: '/deposit',
      games: '/games',
      casinoLive: '/casino-live',
      instantGames: '/instant-games'
    });

    (useMatch as jest.Mock).mockReturnValue(null);
  });

  it('should return true when on game page and mobile', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: true
    });

    (useMatch as jest.Mock).mockReturnValueOnce({ params: {} });

    const { result } = renderHook(() => useIsNotAllowedSmarticoPage());

    expect(result.current).toBe(true);
  });

  it('should return true when on deposit page and mobile', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: true
    });

    (useMatch as jest.Mock)
      .mockReturnValueOnce(null)
      .mockReturnValueOnce(null)
      .mockReturnValueOnce(null)
      .mockReturnValueOnce({ params: {} });

    const { result } = renderHook(() => useIsNotAllowedSmarticoPage());

    expect(result.current).toBe(true);
  });

  it('should return false when on game page but desktop', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });

    (useMatch as jest.Mock).mockReturnValueOnce({ params: {} });

    const { result } = renderHook(() => useIsNotAllowedSmarticoPage());

    expect(result.current).toBe(false);
  });

  it('should return false when not on restricted pages', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: true
    });

    const { result } = renderHook(() => useIsNotAllowedSmarticoPage());

    expect(result.current).toBe(false);
  });
});
