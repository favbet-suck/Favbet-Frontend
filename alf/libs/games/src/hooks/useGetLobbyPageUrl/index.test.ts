import { renderHook } from '@testing-library/react';
import * as cmsHook from '@namespace/cms';
import * as settingsHook from '../useCasinoSettings';
import { useGetLobbyPageUrl } from '.';

jest.mock('@namespace/cms');
jest.mock('../../../../cms/src/storeSettings/selectors/generalRoutes');
jest.mock('../useCasinoSettings');

describe('useGetLobbyPageUrl', () => {
  const mockGeneralRoutes = {
    home: '/casino-home',
    lobby: '/casino-lobby',
    oldLobby: '/casino-old'
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (cmsHook.useGeneralRoutes as jest.Mock).mockReturnValue(mockGeneralRoutes);
    (cmsHook.useComponentConfig as jest.Mock).mockReturnValue({});
    (settingsHook.useCasinoSettings as jest.Mock).mockReturnValue({
      lobbyRouteName: 'lobby'
    });
  });

  it('returns URL from casinoType lobbyRouteName', () => {
    const { result } = renderHook(() => useGetLobbyPageUrl('casino'));
    expect(result.current).toBe('/casino-lobby');
  });

  it('returns URL from opts.pageGeneralRouteName when provided', () => {
    const { result } = renderHook(() =>
      useGetLobbyPageUrl('casino', { pageGeneralRouteName: 'home' })
    );
    expect(result.current).toBe('/casino-home');
  });

  it('returns URL from opts.lobbyRouteName if pageGeneralRouteName not provided', () => {
    const { result } = renderHook(() =>
      useGetLobbyPageUrl('casino', { lobbyRouteName: 'oldLobby' })
    );
    expect(result.current).toBe('/casino-old');
  });

  it('returns URL from config.pageGeneralRouteName if no opts provided', () => {
    (cmsHook.useComponentConfig as jest.Mock).mockReturnValue({
      pageGeneralRouteName: 'home'
    });
    const { result } = renderHook(() => useGetLobbyPageUrl('casino'));
    expect(result.current).toBe('/casino-home');
  });

  it('returns URL from config.lobbyRouteName as fallback', () => {
    (cmsHook.useComponentConfig as jest.Mock).mockReturnValue({
      lobbyRouteName: 'oldLobby'
    });
    const { result } = renderHook(() => useGetLobbyPageUrl('casino'));
    expect(result.current).toBe('/casino-old');
  });

  it('returns undefined if the resolved route name does not exist in generalRoutes', () => {
    const { result } = renderHook(() =>
      useGetLobbyPageUrl('casino', { pageGeneralRouteName: 'nonExistentRoute' })
    );
    expect(result.current).toBeUndefined();
  });
});
