import { renderHook } from '@testing-library/react';
import { REDIRECT_PARAM } from '@namespace/common';
import { USER_ROLES } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import { FAVORITE_CATEGORY } from '../../constants';
import { useGetCasinoCategoryFavorite } from '.';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    login: '/login'
  })
}));

describe('useGetCasinoCategoryFavorite', () => {
  const defaultParams = {
    lobbyPageUrl: '/lobby',
    logo: 'logo.png',
    logoActive: 'logoActive.png'
  };

  beforeEach(() => {
    useUserStore.setState({ role: USER_ROLES.USER });
  });

  it('should return an empty array when showFavoritesCategory is false', () => {
    const { result } = renderHook(() =>
      useGetCasinoCategoryFavorite({
        showFavoritesCategory: false,
        ...defaultParams
      })
    );
    expect(result.current).toEqual([]);
  });

  it('should return favorite category without link when role is USER', () => {
    const { result } = renderHook(() =>
      useGetCasinoCategoryFavorite({
        showFavoritesCategory: true,
        ...defaultParams
      })
    );

    expect(result.current).toEqual([
      {
        id: FAVORITE_CATEGORY.id,
        title: FAVORITE_CATEGORY.title,
        logo: defaultParams.logo,
        logoActive: defaultParams.logoActive
      }
    ]);
  });

  it('should return favorite category with link when role is GUEST', () => {
    useUserStore.setState({ role: USER_ROLES.GUEST });

    const { result } = renderHook(() =>
      useGetCasinoCategoryFavorite({
        showFavoritesCategory: true,
        ...defaultParams
      })
    );

    expect(result.current).toEqual([
      {
        id: FAVORITE_CATEGORY.id,
        title: FAVORITE_CATEGORY.title,
        link: `/login?${REDIRECT_PARAM}${defaultParams.lobbyPageUrl}/${FAVORITE_CATEGORY.id}`,
        logo: defaultParams.logo,
        logoActive: defaultParams.logoActive
      }
    ]);
  });
});
