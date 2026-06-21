import { useContext } from 'react';
import { renderHook } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import { useMatchPath } from '@namespace/router';
import { useGeneralRoutes } from '../../../../cms/src/storeSettings/selectors/generalRoutes';
import { CASINO_TYPE } from '../../constants';
import { useGetURLFilters } from './useGetURLFilters';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useMatchPath: jest.fn()
}));

jest.mock('../../../../cms/src/storeSettings/selectors/generalRoutes', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({
    games: '/casino',
    casinoLive: 'test'
  })),
  useOtherSettings: jest.fn(() => ({
    casinoSettings: {
      casino: {
        pageGeneralRouteName: 'games'
      }
    }
  })),
  useComponentConfig: jest.fn(() => ({})),
  SiteSettingsContext: 'SiteSettingsContext'
}));

describe('games/hooks/useGetURLFilters', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (useGeneralRoutes as jest.Mock).mockReturnValue({
      games: '/casino',
      casinoLive: 'test'
    });

    (useContext as jest.Mock).mockImplementation((context) => {
      if (context === SiteSettingsContext) {
        return [{ gamesServices: [] }];
      }
      return [];
    });
  });

  it('should return array with empty provider and category when provider does not exist', () => {
    (useMatchPath as jest.Mock).mockReturnValue({
      provider: '',
      category: 'hot'
    });

    const { result } = renderHook(() => useGetURLFilters(CASINO_TYPE.CASINO));

    expect(result.current).toStrictEqual(['', 'hot']);
  });

  it('should return array with provider and category when provider exists', () => {
    (useMatchPath as jest.Mock).mockReturnValue({
      provider: 'test',
      category: 'test'
    });

    const { result } = renderHook(() => useGetURLFilters(CASINO_TYPE.CASINO));

    expect(useMatchPath).toHaveBeenCalledTimes(1);
    expect(result.current).toEqual(['test', 'test']);
  });
});
