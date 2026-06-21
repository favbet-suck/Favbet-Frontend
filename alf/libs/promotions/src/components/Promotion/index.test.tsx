import React, { PropsWithChildren } from 'react';
import { render, screen } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { useUserStore } from '@namespace/user/src/store';
import { promotionsActions, usePromotionsStore } from '../../store';
import Promotion from './index';

const mockUseLocation = jest.fn();
const mockUseRouteParams = jest.fn();
const mockUseGetActivePromoType = jest.fn();
const mockUseUserSegmentsIncludes = jest.fn();
const mockUseGeneralRoutes = jest.fn();

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: PropsWithChildren<Record<string, unknown>>) => (
    <div {...props}>{children}</div>
  ),
  AText: ({
    children,
    ...props
  }: PropsWithChildren<Record<string, unknown>>) => (
    <span {...props}>{children}</span>
  )
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ t: (k: string) => k, language: 'en' }),
  useLocation: () => mockUseLocation(),
  LocalizedRedirect: ({ to }: { to: string }) => (
    <div data-testid="redirect">{to}</div>
  )
}));

jest.mock('@namespace/router', () => ({
  useRouteParams: () => mockUseRouteParams()
}));

jest.mock('@namespace/cms', () => {
  const ReactActual = jest.requireActual<typeof import('react')>('react');

  return {
    SiteSettingsContext: ReactActual.createContext([
      { siteConfig: { defaultCurrency: 'USD' } }
    ]),
    useComponentConfig: () => ({ showYouMayBeInterestedIn: false }),
    useGeneralRoutes: () => mockUseGeneralRoutes(),
    useOtherSettings: () => ({ page404Config: {} })
  };
});

jest.mock('@namespace/segments', () => ({
  useUserSegmentsIncludes: () => mockUseUserSegmentsIncludes()
}));

jest.mock('../../hooks', () => ({
  useGetActivePromoType: () => mockUseGetActivePromoType(),
  useGetPromotionGoBack: () => jest.fn(),
  useGetPromotionPageRouteByPromoType: () => '/promotions'
}));

jest.mock('../BannerImage', () => ({
  BannerImage: () => <div data-testid="banner-image" />
}));

jest.mock('../PromotionGamesSection', () => ({
  PromotionGamesSection: () => <div data-testid="games-section" />
}));

jest.mock('../SimilarPromotions', () => () => (
  <div data-testid="similar-promotions" />
));

jest.mock('../TournamentLeaderboard', () => ({
  TournamentLeaderboard: () => <div data-testid="leaderboard" />
}));

jest.mock('../../common/TournamentTakePartButton', () => ({
  TournamentTakePartButton: () => <button data-testid="take-part-btn" />
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => <div data-testid="icon" />
}));

jest.mock('@namespace/device', () => {
  const actual =
    jest.requireActual<typeof import('@namespace/device')>('@namespace/device');

  return {
    ...actual,
    useGetPlatform: () => 'web'
  };
});

describe('Promotion', () => {
  const mockUserGuest = {
    id: undefined,
    userInfoLoaded: true,
    statuses: {
      isBonusHunter: false,
      isAddictedUser: false
    },
    activeCurrency: 'USD'
  };

  const mockUserLoggedIn = {
    ...mockUserGuest,
    id: 123
  };

  const promo = {
    promoId: '1',
    title: 'Promo title',
    titleTranslationKey: 'promo.title',
    promotionPageItems: [{ item: 'bannerImage' }],
    periodStart: new Date(Date.now() - 10000).toISOString(),
    periodEnd: new Date(Date.now() + 10000).toISOString(),
    desktop: {
      defaultImageLink: 'image.jpg',
      defaultImageLinkDark: 'image-dark.jpg',
      imagesPerLanguage: {}
    },
    showTakePart: true,
    tournamentId: 't1',
    userSegments: []
  };

  beforeEach(() => {
    jest.clearAllMocks();

    jest
      .spyOn(promotionsActions, 'FETCH_PROMOTIONS')
      .mockResolvedValue(undefined);

    useDeviceStore.setState({
      isMobile: false,
      realPageType: 'desktop'
    });

    mockUseLocation.mockReturnValue({
      pathname: '/promotions/tournament/1'
    });

    mockUseRouteParams.mockReturnValue({
      promoId: '1'
    });

    mockUseGeneralRoutes.mockReturnValue({
      promotion: '/promotions',
      promotions: '/promotions',
      tournament: '/tournament'
    });

    mockUseGetActivePromoType.mockReturnValue('tournament');
    mockUseUserSegmentsIncludes.mockReturnValue(() => true);

    useUserStore.setState(mockUserLoggedIn);

    usePromotionsStore.setState({
      isTournamentsLoaded: true,
      hasPromotions: true,
      promotions: [promo]
    } as unknown as Parameters<typeof usePromotionsStore.setState>[0]);
  });

  it('renders promotion page', () => {
    render(<Promotion />);
    expect(screen.getByTestId('banner-image')).toBeInTheDocument();
  });

  it('returns null when promo not found', () => {
    usePromotionsStore.setState({
      promotions: []
    } as unknown as Parameters<typeof usePromotionsStore.setState>[0]);

    const { container } = render(<Promotion />);
    expect(container.firstChild).toBeNull();
  });

  it('renders redirect when user not in segments and userInfoLoaded=true', () => {
    mockUseUserSegmentsIncludes.mockReturnValue(() => false);

    useUserStore.setState({ ...mockUserLoggedIn, userInfoLoaded: true });

    render(<Promotion />);

    expect(screen.getByTestId('redirect')).toHaveTextContent(
      '/promotions/tournament'
    );
  });
});
