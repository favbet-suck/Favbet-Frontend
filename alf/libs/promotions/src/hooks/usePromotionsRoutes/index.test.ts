import { renderHook } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { useHistory, useMatchPath } from '@namespace/router';
import { DEFAULT_ACTIVE_TAG } from '../../constants';
import { usePromotionsRoutes } from './index';

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(),
  useMatchPath: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

describe('usePromotionsRoutes', () => {
  const mockReplace = jest.fn();
  const mockPromotions = '/promotions';
  const mockPromotion = '/promotion';
  const mockTournament = '/tournament';

  beforeEach(() => {
    jest.clearAllMocks();

    (useHistory as jest.Mock).mockReturnValue({ replace: mockReplace });
    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/promotions/bonuses'
    });
    (useGeneralRoutes as jest.Mock).mockReturnValue({
      promotions: mockPromotions,
      promotion: mockPromotion,
      tournament: mockTournament
    });
    (useMatchPath as jest.Mock).mockReturnValue({
      category: 'bonuses',
      tag: 'vip'
    });
  });

  it('should redirect to default promotion route if empty promo page', () => {
    (useLocation as jest.Mock).mockReturnValue({
      pathname: `${mockPromotion}/`
    });

    renderHook(() =>
      usePromotionsRoutes({
        enabledPromoTabs: ['promotions', 'bonuses'],
        enabledTags: {},
        validTags: []
      })
    );

    expect(mockReplace).toHaveBeenCalledWith(mockPromotions);
  });
  it('should redirect to the first enabled promo type and default tag if incorrect promo route', () => {
    (useMatchPath as jest.Mock).mockReturnValue({
      category: 'invalid_category',
      tag: 'invalid_tag'
    });

    renderHook(() =>
      usePromotionsRoutes({
        enabledPromoTabs: ['promotions', 'bonuses'],
        enabledTags: {},
        validTags: []
      })
    );

    expect(mockReplace).toHaveBeenCalledWith(
      `${mockPromotions}/promotions/${DEFAULT_ACTIVE_TAG}`
    );
  });
  it('should use validTags if provided', () => {
    const validTags = [
      {
        categoryNameTranslationKey: 'content.promo.category.all',
        categoryName: 'all',
        list: {
          new_welcome: {
            itemId: 'new_welcome',
            userSegments: []
          }
        },
        userSegments: []
      }
    ];

    renderHook(() =>
      usePromotionsRoutes({
        enabledPromoTabs: ['bonuses'],
        enabledTags: {},
        validTags
      })
    );

    expect(mockReplace).toHaveBeenCalledWith(
      `${mockPromotions}/bonuses/${DEFAULT_ACTIVE_TAG}`
    );
  });
  it('should redirect to the correct promo route based on enabledPromoTypes', () => {
    renderHook(() =>
      usePromotionsRoutes({
        enabledPromoTabs: ['tournaments', 'bonuses'],
        enabledTags: {},
        validTags: []
      })
    );

    expect(mockReplace).toHaveBeenCalledWith(
      `${mockPromotions}/bonuses/${DEFAULT_ACTIVE_TAG}`
    );
  });
  it('should handle empty enabledTags and validTags gracefully', () => {
    renderHook(() =>
      usePromotionsRoutes({
        enabledPromoTabs: [],
        enabledTags: {},
        validTags: []
      })
    );

    expect(mockReplace).not.toHaveBeenCalled();
  });
});
