import { renderHook } from '@testing-library/react';
import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { INormalizedGame } from '../../types';
import { useGenerateUlrToLaunchGame } from './index';

jest.mock('lodash-es', () => ({
  isEmpty: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

const mockedIsEmpty = jest.mocked(isEmpty);
const mockedUseGeneralRoutes = jest.mocked(useGeneralRoutes);

describe('useGenerateUlrToLaunchGame', () => {
  const mockGamePreview = '/show-game';

  const mockGame: INormalizedGame = {
    gameCode: 'test-game-code',
    gameId: 'test-game-id',
    gameName: 'Test Game',
    gameTypes: ['slot'],
    gamesImages: {
      standardImage: 'test-image.jpg'
    },
    group: 'slots',
    hasDemoSupport: true,
    launchGameId: 'test-launch-id',
    name: 'Test Game',
    provider: 'TestProvider',
    providerId: 'test-provider',
    providerName: 'Test Provider',
    tags: ['popular'],
    image: 'test-image.jpg'
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockedUseGeneralRoutes.mockReturnValue({
      gamePreview: mockGamePreview
    } as ReturnType<typeof useGeneralRoutes>);
  });

  it('should return empty string when game is empty', () => {
    mockedIsEmpty.mockReturnValue(true);

    const { result } = renderHook(() =>
      useGenerateUlrToLaunchGame({
        serviceUrl: 'https://example.com',
        game: mockGame
      })
    );

    expect(result.current).toBe('');
    expect(mockedIsEmpty).toHaveBeenCalledWith(mockGame);
  });

  it('should generate correct URL without gameBackTo parameter', () => {
    mockedIsEmpty.mockReturnValue(false);
    const serviceUrl = 'https://example.com';

    const { result } = renderHook(() =>
      useGenerateUlrToLaunchGame({
        serviceUrl,
        game: mockGame
      })
    );

    const expectedUrl = `${serviceUrl}${mockGamePreview}/${mockGame.providerId}/${mockGame.gameId}/?playMode=real`;
    expect(result.current).toBe(expectedUrl);
  });

  it('should generate correct URL with gameBackTo parameter', () => {
    mockedIsEmpty.mockReturnValue(false);
    const serviceUrl = 'https://example.com';
    const gameBackTo = '/casino';

    const { result } = renderHook(() =>
      useGenerateUlrToLaunchGame({
        serviceUrl,
        game: mockGame,
        gameBackTo
      })
    );

    const expectedUrl = `${serviceUrl}${mockGamePreview}/${mockGame.providerId}/${mockGame.gameId}/?playMode=real&backTo=${gameBackTo}`;
    expect(result.current).toBe(expectedUrl);
  });

  it('should use different gamePreview route from useGeneralRoutes', () => {
    mockedIsEmpty.mockReturnValue(false);
    const customGamePreview = '/custom-game-preview';
    mockedUseGeneralRoutes.mockReturnValue({
      gamePreview: customGamePreview
    } as ReturnType<typeof useGeneralRoutes>);

    const serviceUrl = 'https://example.com';

    const { result } = renderHook(() =>
      useGenerateUlrToLaunchGame({
        serviceUrl,
        game: mockGame
      })
    );

    const expectedUrl = `${serviceUrl}${customGamePreview}/${mockGame.providerId}/${mockGame.gameId}/?playMode=real`;
    expect(result.current).toBe(expectedUrl);
  });

  it('should include backTo parameter only when gameBackTo is provided', () => {
    mockedIsEmpty.mockReturnValue(false);
    const serviceUrl = 'https://example.com';
    const gameBackTo = '/casino';

    const { result } = renderHook(() =>
      useGenerateUlrToLaunchGame({
        serviceUrl,
        game: mockGame,
        gameBackTo
      })
    );

    expect(result.current).toContain('&backTo=/casino');
  });

  it('should follow the correct URL pattern structure', () => {
    mockedIsEmpty.mockReturnValue(false);
    const serviceUrl = 'https://example.com';
    const gameBackTo = '/casino';

    const { result } = renderHook(() =>
      useGenerateUlrToLaunchGame({
        serviceUrl,
        game: mockGame,
        gameBackTo
      })
    );

    const urlParts = result.current.split('/');
    expect(urlParts[0]).toBe('https:');
    expect(urlParts[2]).toBe('example.com');
    expect(urlParts[3]).toBe(mockGamePreview.slice(1)); // Remove leading slash
    expect(urlParts[4]).toBe(mockGame.providerId);
    expect(urlParts[5]).toBe(mockGame.gameId);
    expect(result.current).toContain('?playMode=real');
  });
});
