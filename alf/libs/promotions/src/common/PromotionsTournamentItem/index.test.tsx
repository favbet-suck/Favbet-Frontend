import '@testing-library/jest-dom';

import type { ComponentType } from 'react';
import React, { HTMLAttributes, PropsWithChildren } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import { usePromotionsStore } from '../../store';
import { PromotionType } from '../../store/types';
import { PromotionsTournamentItem } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({
    children,
    ...props
  }: PropsWithChildren<HTMLAttributes<HTMLSpanElement>>) => (
    <span {...props}>{children}</span>
  ),
  Box: ({
    children,
    ...props
  }: PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>) => (
    <div {...props}>{children}</div>
  ),
  ProgressBar: () => <div data-testid="progress-bar" />
}));

jest.mock('@namespace/themes', () => ({
  useGetImage: () => (l: string) => l,
  useThemeComponents: () => ({}),
  getThemesComponent: <P,>(Component: ComponentType<P>) => Component
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {},
  logAction: jest.fn(),
  useLogAmplitude: () => jest.fn()
}));

jest.mock('@namespace/cms', () => {
  const ReactActual = jest.requireActual<typeof import('react')>('react');

  return {
    useGeneralRoutes: () => ({ tournament: '/tournament' }),
    useOtherSettings: () => ({ isPutCurrencyRightTournaments: false }),
    SiteSettingsContext: ReactActual.createContext(null)
  };
});

jest.mock('@namespace/user', () => ({
  userActions: { CONFIGURE_WALLETS: 'CONFIGURE_WALLETS' }
}));

jest.mock('@namespace/common', () => ({
  ResponsiveImage: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <img alt="promoImage" {...props} />
  ),
  useGetNumberOfDecimalPlaces: () => 2
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: () => ({ realPageType: 'desktop' })
}));

jest.mock('@namespace/helpers', () => ({
  getCountryIdFromCookie: () => 'US',
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (k: string, d?: string) => d ?? k,
    language: 'en',
    c: { formatCurrencySymbol: () => '$' }
  }),
  useLocation: () => ({ pathname: '/current' })
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: () => ({ errorNotification: jest.fn() })
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({ push: jest.fn() })
}));

jest.mock('@namespace/games', () => ({
  formatNumToAmount: jest.fn(() => '1 000')
}));

jest.mock('../../store', () => {
  const actual = jest.requireActual('../../store');
  return {
    ...actual,
    useGetTournamentServiceTournamentInfo: jest.fn(() => ({
      user: {
        participant: true,
        blocked: false,
        qualificationProgress: { qualificationBets: 1, bets: 10 }
      },
      leaderboard: []
    }))
  };
});

jest.mock('../../utils', () => ({
  getPromoImage: () => 'image.jpg',
  getPromoItemByCurrency: () => 'description.key',
  getTournamentPrizeByCurrency: () => ({
    tournamentPrize: '1000',
    tournamentCurrency: 'USD'
  })
}));

jest.mock('./useGetCardContentSettings', () => ({
  useGetCardContentSettings: () => ({
    isDescriptionShown: true,
    isTakePartButtonShown: false,
    isQualificationProgressBarShown: false,
    isTimerShown: false,
    isUserBlockedShown: false
  })
}));

jest.mock('../Tags', () => () => <div data-testid="tags" />);
jest.mock('../DateTime', () => () => <div data-testid="timer" />);
jest.mock('../TournamentTakePartButton', () => () => (
  <button data-testid="take-part" />
));
jest.mock('./TournamentItemInfoSkeleton', () => ({
  TournamentItemInfoSkeleton: () => <div data-testid="skeleton" />
}));

const promo: PromotionType = {
  _id: '1',
  promoId: 'promo-1',
  bonusId: 1,
  bonusTemplateId: '10',
  bonusSourceType: 'crm',
  type: 'BONUS',
  tags: [],
  showFrom: '2026-01-01',
  showTo: '2026-12-31',
  titleTranslationKey: 'bonus.title',
  title: 'Bonus Title',
  settingsPerCurrency: [],
  isBonusActive: false,
  isBonusFinished: false,
  showTimerInsteadPeriod: false,
  defaultDescriptionTranslationKey: 'bonus.description',
  defaultDescriptionSnippetId: 'snippet1',
  defaultDescription: 'Default description',
  defaultDescriptionSnippet: '<p>html</p>',
  periodStart: '2026-01-01',
  periodEnd: '2026-12-31',
  repeatEvery: 0,
  period: 'year',
  system: 'crm',
  enabled: true,
  showTakePart: true,
  showLeaderboardAtLobby: false,
  desktop: {
    defaultImageLink: '',
    defaultImageLinkDark: '',
    imagesPerLanguage: []
  },
  tablet: {
    defaultImageLink: '',
    defaultImageLinkDark: '',
    imagesPerLanguage: []
  },
  mobile: {
    defaultImageLink: '',
    defaultImageLinkDark: '',
    imagesPerLanguage: []
  },
  daysOfWeek: [],
  showDateWhenActive: false,
  frequency: 'once',
  limitPerPlayer: null,
  repetitionsTotal: '1',
  imagesPerLanguage: [],
  leaderboardPrizes: [],
  userSegments: [],
  setSchedule: false
};

const mockSiteSettings = [
  {
    promoTags: [],
    siteConfig: {
      defaultCurrency: 'USD'
    }
  }
];

const renderWithContext = (ui: React.ReactElement) =>
  render(
    <SiteSettingsContext.Provider value={mockSiteSettings}>
      {ui}
    </SiteSettingsContext.Provider>
  );

describe('PromotionsTournamentItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    usePromotionsStore.setState({
      isTournamentsLoaded: true
    });

    useUserStore.setState({
      id: 123,
      userInfoLoaded: true,
      activeCurrency: 'USD',
      bettingCurrency: null
    } as unknown as Record<string, unknown>);
  });

  it('renders tournament card container', () => {
    renderWithContext(<PromotionsTournamentItem promo={promo} index={1} />);

    expect(
      document.querySelector('[data-role="tournaments-item"]')
    ).toBeInTheDocument();
  });

  it('displays tournament title from promo data', () => {
    renderWithContext(<PromotionsTournamentItem promo={promo} />);

    expect(
      document.querySelector('[data-role="tournaments-item-title"]')
        ?.textContent
    ).toBe('promo-1');
  });

  it('handles click on tournament card without errors', () => {
    renderWithContext(<PromotionsTournamentItem promo={promo} />);

    const card = document.querySelector(
      '[data-role="tournaments-item"]'
    ) as HTMLElement;

    fireEvent.click(card);

    expect(card).toBeInTheDocument();
  });
});
