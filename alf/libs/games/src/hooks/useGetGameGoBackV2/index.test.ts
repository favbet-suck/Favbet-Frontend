import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useGetGameGoBackPathV2 } from '../useGetGameGoBackPathV2';
import { useGetGameGoBackV2 } from '.';

const mockPush = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@namespace/router', () => ({
  useHistory: () => ({ push: mockPush }),
  useNavigate: () => mockNavigate
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('../useGetGameGoBackPathV2', () => ({
  useGetGameGoBackPathV2: jest.fn()
}));

describe('useGetGameGoBackV2 (your mocking style)', () => {
  const casinoLobbyUrl = '/casino';
  const providerServiceId = 'provider-1';

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('redirects to lobby if no history', () => {
    useOtherSettings.mockReturnValue({
      casinoProvidersWithBackToLobbyOnly: []
    });
    (useGetGameGoBackPathV2 as jest.Mock).mockReturnValue({
      hasHistory: false,
      gameGoBackPath: ''
    });

    const { result } = renderHook(() =>
      useGetGameGoBackV2(casinoLobbyUrl, providerServiceId)
    );

    act(() => {
      result.current();
    });

    expect(mockPush).toHaveBeenCalledWith(casinoLobbyUrl);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('redirects to lobby if provider is in backToLobbyOnly', () => {
    useOtherSettings.mockReturnValue({
      casinoProvidersWithBackToLobbyOnly: [providerServiceId]
    });
    (useGetGameGoBackPathV2 as jest.Mock).mockReturnValue({
      hasHistory: true,
      gameGoBackPath: '/previous-page'
    });

    const { result } = renderHook(() =>
      useGetGameGoBackV2(casinoLobbyUrl, providerServiceId)
    );

    act(() => {
      result.current();
    });

    expect(mockPush).toHaveBeenCalledWith(casinoLobbyUrl);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('goes back with navigate(-1) if history exists and provider is not in the list', () => {
    useOtherSettings.mockReturnValue({
      casinoProvidersWithBackToLobbyOnly: ['some-other-provider']
    });
    (useGetGameGoBackPathV2 as jest.Mock).mockReturnValue({
      hasHistory: true,
      gameGoBackPath: '/previous-page'
    });

    const { result } = renderHook(() =>
      useGetGameGoBackV2(casinoLobbyUrl, providerServiceId)
    );

    act(() => {
      result.current();
    });

    expect(mockNavigate).toHaveBeenCalledWith(-1);
    expect(mockPush).not.toHaveBeenCalled();
  });
});
