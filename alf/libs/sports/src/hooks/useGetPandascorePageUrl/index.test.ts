import { renderHook } from '@testing-library/react';
import { useGeneralRoutes, useSportsSettings } from '@namespace/cms';
import { encodeObjToUriParam } from '@namespace/helpers';
import { useGetPandascorePageUrl } from './index';

jest.mock('@namespace/cms', () => ({
  useSportsSettings: jest.fn(),
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  encodeObjToUriParam: jest.fn()
}));

describe('useGetPandascorePageUrl', () => {
  it('should return the original URL if it is not a valid PandaScore URL', () => {
    (useSportsSettings as jest.Mock).mockReturnValue({
      pandascoreUserName: 'testUser',
      pandascoreUrls: ['https://pandascore.com']
    });
    (useGeneralRoutes as jest.Mock).mockReturnValue({
      sportsStatistics: '/stats'
    });

    const { result } = renderHook(() =>
      useGetPandascorePageUrl('https://example.com')
    );

    expect(result.current).toBe('https://example.com');
  });

  it('should return encoded URL if it is a valid PandaScore URL', () => {
    (useSportsSettings as jest.Mock).mockReturnValue({
      pandascoreUserName: 'testUser',
      pandascoreUrls: ['https://pandascore.com']
    });
    (useGeneralRoutes as jest.Mock).mockReturnValue({
      sportsStatistics: '/stats'
    });
    (encodeObjToUriParam as jest.Mock).mockReturnValue('encodedData');

    const { result } = renderHook(() =>
      useGetPandascorePageUrl('https://pandascore.com/stat')
    );

    expect(result.current).toBe('/stats?data=encodedData');
  });

  it('should return an empty string and log an error if encoding fails', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    (useSportsSettings as jest.Mock).mockReturnValue({
      pandascoreUserName: 'testUser',
      pandascoreUrls: ['https://pandascore.com']
    });
    (useGeneralRoutes as jest.Mock).mockReturnValue({
      sportsStatistics: '/stats'
    });
    (encodeObjToUriParam as jest.Mock).mockReturnValue('');

    const { result } = renderHook(() =>
      useGetPandascorePageUrl('https://pandascore.com/stat')
    );

    expect(result.current).toBe('');
    expect(consoleSpy).toHaveBeenCalledWith('Error encoding statistics url.');
    consoleSpy.mockRestore();
  });

  it('should return the original URL if the user is null or empty', () => {
    (useSportsSettings as jest.Mock).mockReturnValue({
      pandascoreUserName: '',
      pandascoreUrls: ['https://pandascore.com']
    });
    (useGeneralRoutes as jest.Mock).mockReturnValue({
      sportsStatistics: '/stats'
    });

    const { result } = renderHook(() =>
      useGetPandascorePageUrl('https://pandascore.com/stat')
    );

    expect(result.current).toBe('https://pandascore.com/stat');
  });

  it('should return the original URL if there are no PandaScore URLs configured', () => {
    (useSportsSettings as jest.Mock).mockReturnValue({
      pandascoreUserName: 'testUser',
      pandascoreUrls: []
    });
    (useGeneralRoutes as jest.Mock).mockReturnValue({
      sportsStatistics: '/stats'
    });

    const { result } = renderHook(() =>
      useGetPandascorePageUrl('https://pandascore.com/stat')
    );

    expect(result.current).toBe('https://pandascore.com/stat');
  });
});
