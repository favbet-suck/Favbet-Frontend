import '@testing-library/jest-dom';

import React, { HTMLAttributes, PropsWithChildren } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import { PromotionType, SiteSettings } from '../../../store/types';
import { BonusItem } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    ...props
  }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) => (
    <div {...props}>{children}</div>
  ),
  AText: ({
    children,
    ...props
  }: PropsWithChildren<HTMLAttributes<HTMLSpanElement>>) => (
    <span {...props}>{children}</span>
  )
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: () => ({
    realPageType: 'desktop',
    isMobile: false
  })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (k: string) => k,
    language: 'en',
    f: {
      getDateTime: ({ date }: { date?: string } = {}) =>
        date ? new Date(date) : new Date('2026-02-01')
    }
  })
}));

jest.mock('@namespace/themes', () => ({
  useGetImage: () => jest.fn(() => 'image.png'),
  getThemesComponent: jest.fn()
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    PROMOS_BONUS_EXPAND: 'PROMOS_BONUS_EXPAND'
  },
  useLogAmplitude: () => jest.fn()
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => <div data-testid="icon" />
}));

jest.mock('../../BonusTakePartButton', () => ({
  BonusTakePartButton: ({
    onSuccessTakePart,
    isDisable
  }: {
    onSuccessTakePart: (id: number) => void;
    isDisable: boolean;
  }) => (
    <button
      data-testid="take-part-btn"
      disabled={isDisable}
      onClick={() => onSuccessTakePart(999)}
    >
      take part
    </button>
  )
}));

jest.mock('./BonusDetailsButton', () => ({
  BonusDetailsButton: ({ bonusId }: { bonusId: number }) => (
    <div data-testid="details-btn">{bonusId}</div>
  )
}));

jest.mock('../../DateTime', () => () => (
  <div data-testid="datetime">datetime</div>
));

jest.mock('../../Tags', () => () => <div data-testid="tags" />);

jest.mock('@namespace/snippets', () => ({
  HTMLSnippet: ({ snippetId }: { snippetId: string }) => (
    <div data-testid="snippet">{snippetId}</div>
  )
}));

jest.mock('@namespace/common', () => ({
  InnerHtmlContent: ({ html }: { html: string }) => (
    <div data-testid="inner-html">{html}</div>
  )
}));

jest.mock('@namespace/helpers', () => ({
  getSessionStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {
    PREV_PATHNAME: 'prev_pathname'
  },
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('../../../utils/getPromoImage', () => jest.fn(() => 'promo.png'));

jest.mock('../../../utils/getPromoItemByCurrency', () =>
  jest.fn(() => 'desc.key')
);

const siteSettingsMock: [SiteSettings] = [
  {
    promoTags: [],
    siteConfig: {
      defaultCurrency: 'USD'
    }
  }
];

const basePromo: PromotionType = {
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

const renderComponent = (
  props: {
    promo?: Partial<PromotionType>;
    togglePromoItem?: jest.Mock;
    promoItemActiveId?: string;
    activeTag?: string;
  } = {}
) =>
  render(
    <SiteSettingsContext.Provider value={siteSettingsMock}>
      <BonusItem
        promo={{ ...basePromo, ...props.promo }}
        togglePromoItem={props.togglePromoItem}
        promoItemActiveId={props.promoItemActiveId}
        activeTag={props.activeTag}
      />
    </SiteSettingsContext.Provider>
  );

const byRoleAttr = (role: string) =>
  document.querySelector(`[data-role="${role}"]`) as HTMLElement | null;

describe('BonusItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    useUserStore.setState({
      activeWalletFields: {
        currency: 'USD'
      }
    } as unknown as Record<string, unknown>);
  });

  it('renders title and description', () => {
    renderComponent();

    expect(byRoleAttr('promo-bonus-item-title')).toBeInTheDocument();
    expect(byRoleAttr('promo-bonus-item-description')).toBeInTheDocument();
  });

  it('shows take part button when bonus is not active', () => {
    renderComponent();

    expect(screen.getByTestId('take-part-btn')).toBeInTheDocument();
    expect(screen.getByTestId('take-part-btn')).not.toBeDisabled();
  });

  it('switches to details button after successful participation', () => {
    renderComponent();

    fireEvent.click(screen.getByTestId('take-part-btn'));

    expect(screen.getByTestId('details-btn')).toHaveTextContent('999');
  });

  it('calls togglePromoItem on more info click', () => {
    const togglePromoItem = jest.fn();

    renderComponent({ togglePromoItem });

    fireEvent.click(byRoleAttr('bonus-item-moreinfo-btn') as HTMLElement);

    expect(togglePromoItem).toHaveBeenCalledWith('promo-1');
  });

  it('renders DateTime when bonus is not finished', () => {
    renderComponent();

    expect(screen.getByTestId('datetime')).toBeInTheDocument();
  });

  it('does not render take part button when bonus is finished', () => {
    renderComponent({
      promo: { isBonusFinished: true }
    });

    expect(screen.queryByTestId('take-part-btn')).not.toBeInTheDocument();
  });

  it('disables take part button when periodStart is in the future', () => {
    renderComponent({
      promo: { periodStart: '2026-12-31' }
    });

    expect(screen.getByTestId('take-part-btn')).toBeDisabled();
  });
});
