import { renderHook } from '@testing-library/react';
import { REDIRECT_PARAM } from '@namespace/common';
import { USER_ROLES } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import { CASINO_TYPE, RECOMMENDED_CATEGORY } from '../../constants';
import { useGetCasinoRecommendedCategory } from '.';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [{ gamesServices: [] }])
}));

jest.mock('../../store', () => ({
  useGetRecommendedGamesIds: () => [1],
  gamesStoreActions: {
    PLEX_SET_PAGINATION: jest.fn()
  }
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    login: '/login'
  }),
  useOtherSettings: () => ({
    casinoSettings: {
      casino: {
        serviceName: '',
        favoritesRequestEntityName: '',
        suggesterServiceEntityName: '',
        lobbyRouteName: '',
        defaultFeed: '',
        segmentedFeeds: []
      }
    }
  }),
  SiteSettingsContext: 'SiteSettingsContext'
}));

describe('useGetCasinoRecommendedCategory', () => {
  const defaultParams = {
    lobbyPageUrl: '/lobby',
    logo: 'logo.png',
    logoActive: 'logoActive.png',
    casinoType: CASINO_TYPE.CASINO,
    feedName: 'popular-games'
  };

  beforeEach(() => {
    useUserStore.setState({ role: USER_ROLES.USER });
  });

  it('should return an empty array when showRecommendedCategory is false', () => {
    const { result } = renderHook(() =>
      useGetCasinoRecommendedCategory({
        showRecommendedCategory: false,
        ...defaultParams
      })
    );

    expect(result.current).toEqual([]);
  });

  it('should return recommended category without link when role is USER and recommendedGamesIds not empty', () => {
    const { result } = renderHook(() =>
      useGetCasinoRecommendedCategory({
        showRecommendedCategory: true,
        ...defaultParams
      })
    );

    expect(result.current).toEqual([
      {
        id: RECOMMENDED_CATEGORY.id,
        title: RECOMMENDED_CATEGORY.title,
        logo: defaultParams.logo,
        logoActive: defaultParams.logoActive
      }
    ]);
  });

  it('should return recommended category with link when role is GUEST', () => {
    useUserStore.setState({ role: USER_ROLES.GUEST });

    const { result } = renderHook(() =>
      useGetCasinoRecommendedCategory({
        showRecommendedCategory: true,
        ...defaultParams
      })
    );

    expect(result.current).toEqual([
      {
        id: RECOMMENDED_CATEGORY.id,
        title: RECOMMENDED_CATEGORY.title,
        link: `/login?${REDIRECT_PARAM}${defaultParams.lobbyPageUrl}/${RECOMMENDED_CATEGORY.id}`,
        logo: defaultParams.logo,
        logoActive: defaultParams.logoActive
      }
    ]);
  });
});
