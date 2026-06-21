import React from 'react';
import { render, screen } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import { useDeviceStore } from '@namespace/device';
import { useAccountStatuses } from '@namespace/user/src/store';
import { PROMO_TYPES } from '../../constants';
import { promotionsActions, usePromotionsStore } from '../../store';
import { normalizePromoTabs, parsePromotionsApi } from '../../store/normalize';
import Promotions from './index';

const mockLogAmplitude = jest.fn();

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="box">{children}</div>
  )
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    PROMOS_CATEGORY_OPEN: 'PROMOS_CATEGORY_OPEN'
  },
  useLogAmplitude: jest.fn()
}));

const mockPromotionType = PROMO_TYPES.promotion;

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ t: (k: string) => k, language: 'en' }),
  useLocation: () => ({
    pathname: `/promotions/${mockPromotionType}/all`
  })
}));

jest.mock('@namespace/router', () => ({
  useRouteParams: () => ({
    tag: 'all'
  })
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    promotions: '/promotions'
  }),
  useOtherSettings: () => ({
    splitCategories: []
  }),
  useConfig: () => ({
    config: {}
  })
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: () => ({
    PromotionsLobby: null,
    PromotionsTournamentsLobby: null
  }),
  getThemesComponent: jest.fn()
}));

jest.mock('@namespace/segments', () => ({
  useUserSegmentsIncludes: () => () => true
}));

jest.mock('../../hooks', () => ({
  usePromotionsRoutes: jest.fn()
}));

jest.mock('@namespace/bonuses', () => ({
  AllTypesBonusesList: () => <div data-testid="all-types-bonuses-list" />
}));

jest.mock('../../utils/getValidTags', () => () => ({
  all: { categoryName: 'all' }
}));

jest.mock('../../store/normalize', () => {
  const actual = jest.requireActual('../../store/normalize');

  return {
    ...actual,
    normalizePromoTabs: jest.fn(),
    parsePromotionsApi: jest.fn(),
    parsePromoBonusesApi: jest.fn(() => [])
  };
});

jest.mock('./components', () => ({
  PromotionsSkelet: () => <div data-testid="skeleton" />,
  PromotionsEmptyState: () => <div data-testid="empty" />,
  Categories: () => <div data-testid="categories" />,
  Tags: () => <div data-testid="tags" />,
  PromotionsSplitSkelet: () => <div data-testid="split-skeleton" />,
  BonusesSkelet: () => <div />,
  TournamentsSkelet: () => <div />,
  BonusesSectionToggle: () => <div />
}));

jest.mock('../../common/BonusHunterPromotions', () => () => (
  <div data-testid="bonus-hunter" />
));

jest.mock('@namespace/user/src/store', () => {
  const actual = jest.requireActual<typeof import('@namespace/user/src/store')>(
    '@namespace/user/src/store'
  );

  return {
    ...actual,
    useAccountStatuses: jest.fn()
  };
});

jest.mock('../../common/PromotionsItemWrapper', () => ({
  PromotionsItemWrapper: ({ promo }: { promo: unknown }) => {
    const promoId =
      typeof promo === 'object' && promo !== null && 'promoId' in promo
        ? String((promo as { promoId: unknown }).promoId)
        : '';

    return <div data-testid="promo-item">{promoId}</div>;
  }
}));

jest.mock('../../common/PromotionsBonusItemWrapper', () => ({
  PromotionsBonusItemWrapper: ({ promo }: { promo: unknown }) => {
    const promoId =
      typeof promo === 'object' && promo !== null && 'promoId' in promo
        ? String((promo as { promoId: unknown }).promoId)
        : '';

    return <div data-testid="bonus-item">{promoId}</div>;
  }
}));

jest.mock('../../common/PromotionsTournamentItem', () => ({
  PromotionsTournamentItem: ({ promo }: { promo: unknown }) => {
    const promoId =
      typeof promo === 'object' && promo !== null && 'promoId' in promo
        ? String((promo as { promoId: unknown }).promoId)
        : '';

    return <div data-testid="tournament-item">{promoId}</div>;
  }
}));

jest.mock('../../common/PromotionsWidget', () => ({
  PromotionsWidget: () => <div data-testid="promotions-widget" />
}));

jest.mock('@namespace/device', () => {
  const actual =
    jest.requireActual<typeof import('@namespace/device')>('@namespace/device');

  return {
    ...actual,
    useGetPlatform: () => 'web'
  };
});

describe('Promotions', () => {
  const defaultProps = {
    id: 'promo',
    isNeedFullCoverEmpty: false,
    isNeedSplittedPromosSkeleton: false,
    isNeedToShowTags: true,
    promoSkeletonConfig: {}
  };

  const promoTabs = {
    [PROMO_TYPES.promotion]: {
      enabled: true,
      categories: {
        all: {
          categoryName: 'all',
          list: {
            '1': { itemId: '1' }
          }
        }
      }
    },
    [PROMO_TYPES.bonus]: { enabled: true, categories: {} },
    [PROMO_TYPES.tournament]: { enabled: true, categories: {} },
    [PROMO_TYPES.widget]: { enabled: false, categories: {} }
  };

  const deviceState = {
    isMobile: false,
    realPageType: 'desktop'
  };

  const promotionsStoreNotLoadedState = {
    promotions: [],
    bonuses: [],
    isPromosLoaded: false,
    isPromoBonusesLoaded: false
  };

  const promotionsStoreLoadedEmptyState = {
    promotions: [],
    bonuses: [],
    isPromosLoaded: true,
    isPromoBonusesLoaded: true
  };

  const promotionsStoreLoadedWithPromosState = {
    promotions: [{ promoId: '1' }],
    bonuses: [],
    isPromosLoaded: true,
    isPromoBonusesLoaded: true
  };

  beforeEach(() => {
    jest.clearAllMocks();

    (useLogAmplitude as unknown as jest.Mock).mockReturnValue(mockLogAmplitude);
    (normalizePromoTabs as unknown as jest.Mock).mockReturnValue(promoTabs);
    (parsePromotionsApi as unknown as jest.Mock).mockReturnValue([
      { promoId: '1' }
    ]);

    (useAccountStatuses as unknown as jest.Mock).mockReturnValue({
      isBonusHunter: false,
      isAddictedUser: false
    });

    useDeviceStore.setState(
      deviceState as unknown as Parameters<typeof useDeviceStore.setState>[0]
    );

    usePromotionsStore.setState(
      promotionsStoreNotLoadedState as unknown as Parameters<
        typeof usePromotionsStore.setState
      >[0]
    );

    jest
      .spyOn(promotionsActions, 'FETCH_PROMOTIONS')
      .mockResolvedValue(undefined);
  });

  it('should render skeleton when data is not loaded', () => {
    render(<Promotions {...defaultProps} />);
    expect(screen.getByTestId('skeleton')).toBeInTheDocument();
  });

  it('should render BonusHunterPromotions when user is bonus hunter', () => {
    (useAccountStatuses as unknown as jest.Mock).mockReturnValue({
      isBonusHunter: true,
      isAddictedUser: false
    });

    render(<Promotions {...defaultProps} />);
    expect(screen.getByTestId('bonus-hunter')).toBeInTheDocument();
  });

  it('should render empty state when loaded but no promotions and full cover empty is enabled', () => {
    (parsePromotionsApi as unknown as jest.Mock).mockReturnValue([]);

    usePromotionsStore.setState(
      promotionsStoreLoadedEmptyState as unknown as Parameters<
        typeof usePromotionsStore.setState
      >[0]
    );

    render(<Promotions {...defaultProps} isNeedFullCoverEmpty={true} />);
    expect(screen.getByTestId('empty')).toBeInTheDocument();
  });

  it('should render list of promotions when loaded and promos exist', () => {
    (parsePromotionsApi as unknown as jest.Mock).mockReturnValue([
      { promoId: '1' }
    ]);

    usePromotionsStore.setState(
      promotionsStoreLoadedWithPromosState as unknown as Parameters<
        typeof usePromotionsStore.setState
      >[0]
    );

    render(<Promotions {...defaultProps} />);
    expect(screen.getByTestId('promo-item')).toBeInTheDocument();
  });

  it('should log amplitude when promos loaded', () => {
    usePromotionsStore.setState(
      promotionsStoreLoadedEmptyState as unknown as Parameters<
        typeof usePromotionsStore.setState
      >[0]
    );

    render(<Promotions {...defaultProps} />);

    expect(mockLogAmplitude).toHaveBeenCalledWith(
      expect.objectContaining({
        actionName: 'PROMOS_CATEGORY_OPEN',
        attributes: expect.objectContaining({
          section_name: PROMO_TYPES.promotion,
          category_name: 'all'
        })
      })
    );
  });
});
