import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useHistory, useNavigate } from '@namespace/router';
import { useGetGameGoBackPath } from '../useGetGameGoBackPath';
import { useGetGameGoBack } from '.';

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(),
  useNavigate: jest.fn()
}));
jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));
jest.mock('../useGetGameGoBackPath', () => ({
  useGetGameGoBackPath: jest.fn()
}));

describe('useGetGameGoBack hook', () => {
  const casinoLobbyUrl = '/casino-lobby';
  const providerServiceId = 'provider-1';
  const gameGoBackPath = '/game-back';

  let pushMock: jest.Mock;
  let navigateMock: jest.Mock;

  beforeEach(() => {
    // Create fresh mocks for each test.
    pushMock = jest.fn();
    navigateMock = jest.fn();

    // Set up the history and navigate mocks.
    useHistory.mockReturnValue({ push: pushMock });
    useNavigate.mockReturnValue(navigateMock);

    // Default hook implementations (Classic Mode)
    (useGetGameGoBackPath as jest.Mock).mockReturnValue({
      gameGoBackPath,
      isPrevCasinoPathname: false
    });
    useOtherSettings.mockReturnValue({
      isGoBackInhanced: false,
      casinoProvidersWithBackToLobbyOnly: []
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should call push with gameGoBackPath when using classic mode', () => {
    const { result } = renderHook(() =>
      useGetGameGoBack(casinoLobbyUrl, providerServiceId)
    );

    act(() => {
      result.current();
    });

    expect(pushMock).toHaveBeenCalledWith(gameGoBackPath);
    expect(navigateMock).not.toHaveBeenCalled();
  });

  describe('Enhanced mode', () => {
    beforeEach(() => {
      // Override to enable enhanced behavior.
      useOtherSettings.mockReturnValue({
        isGoBackInhanced: true,
        casinoProvidersWithBackToLobbyOnly: []
      });
    });

    it('should call push with casinoLobbyUrl if providerServiceId is in casinoProvidersWithBackToLobbyOnly', () => {
      useOtherSettings.mockReturnValue({
        isGoBackInhanced: true,
        casinoProvidersWithBackToLobbyOnly: [providerServiceId]
      });

      const { result } = renderHook(() =>
        useGetGameGoBack(casinoLobbyUrl, providerServiceId)
      );

      act(() => {
        result.current(null, -2);
      });

      expect(pushMock).toHaveBeenCalledWith(casinoLobbyUrl);
      expect(navigateMock).not.toHaveBeenCalled();
    });

    it('should call navigate with provided backStepsNegativeNumber when isPrevCasinoPathname is true', () => {
      (useGetGameGoBackPath as jest.Mock).mockReturnValue({
        gameGoBackPath,
        isPrevCasinoPathname: true
      });

      const { result } = renderHook(() =>
        useGetGameGoBack(casinoLobbyUrl, providerServiceId)
      );

      act(() => {
        result.current(null, -3);
      });

      expect(navigateMock).toHaveBeenCalledWith(-3);
      expect(pushMock).not.toHaveBeenCalled();
    });

    it('should default navigate to -1 when backStepsNegativeNumber is not provided and isPrevCasinoPathname is true', () => {
      (useGetGameGoBackPath as jest.Mock).mockReturnValue({
        gameGoBackPath,
        isPrevCasinoPathname: true
      });

      const { result } = renderHook(() =>
        useGetGameGoBack(casinoLobbyUrl, providerServiceId)
      );

      act(() => {
        result.current(null, undefined);
      });

      expect(navigateMock).toHaveBeenCalledWith(-1);
      expect(pushMock).not.toHaveBeenCalled();
    });

    it('should call push with gameGoBackPath if isPrevCasinoPathname is false and providerServiceId is not in casinoProvidersWithBackToLobbyOnly', () => {
      (useGetGameGoBackPath as jest.Mock).mockReturnValue({
        gameGoBackPath,
        isPrevCasinoPathname: false
      });

      const { result } = renderHook(() =>
        useGetGameGoBack(casinoLobbyUrl, providerServiceId)
      );

      act(() => {
        result.current(null, -2);
      });

      expect(pushMock).toHaveBeenCalledWith(gameGoBackPath);
      expect(navigateMock).not.toHaveBeenCalled();
    });
  });
});
