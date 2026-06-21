import React from 'react';
import { render, screen } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { Icon } from '@namespace/icons2';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { DEFAULT_ACTIVE_TAG, PROMO_TYPES } from '../../../../constants';
import type { EnabledPromoTypes } from '../../../../hooks/usePromotionsRoutes/types';
import type { PromoConfig } from '../../../../store/normalize/types';
import { Categories } from './index';

const mockUseOtherSettings = useOtherSettings as unknown as jest.Mock;
const mockUseUserSegmentsIncludes =
  useUserSegmentsIncludes as unknown as jest.Mock;
const mockUseUserInfoLoaded = useUserInfoLoaded as unknown as jest.Mock;
const mockIcon = Icon as unknown as jest.Mock;

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  AText: ({ children }: { children: React.ReactNode }) => (
    <span>{children}</span>
  )
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedLink: ({
    children,
    to,
    'data-role': dataRole
  }: {
    children: React.ReactNode;
    to: string;
    'data-role'?: string;
  }) => (
    <a data-testid={dataRole} data-role={dataRole} href={to}>
      {children}
    </a>
  ),
  useI18n: () => ({
    t: (key: string) => key,
    language: 'en'
  }),
  useLocation: () => ({
    pathname: '/promotions'
  })
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    promotions: '/promotions'
  }),
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/icons2', () => ({
  Icon: jest.fn(({ name }: { name: string }) => (
    <div data-testid="icon" data-name={name} />
  ))
}));

jest.mock('@namespace/segments', () => ({
  useUserSegmentsIncludes: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => ({
  useUserInfoLoaded: jest.fn()
}));

jest.mock('./index.module.css', () => ({}));

jest.mock('../../../../constants', () => ({
  DEFAULT_ACTIVE_TAG: 'all',
  PROMO_TYPES: {
    promotion: 'promotions',
    tournament: 'tournaments',
    bonus: 'bonuses',
    widget: 'widget'
  }
}));

const makePromoConfig = (overrides?: Partial<PromoConfig>): PromoConfig =>
  ({
    promotions: {
      enabled: true,
      placeholderImage: '',
      categories: [{ categoryName: 'all' }]
    },
    bonuses: {
      enabled: true,
      placeholderImage: '',
      categories: [{ categoryName: 'all' }]
    },
    widget: {
      enabled: true,
      placeholderImage: '',
      pageURL: '/w',
      logoURL: 'logo-1',
      titleTranslationKey: 'widget.title',
      userSegments: ['seg-1']
    },
    ...(overrides ?? {})
  }) as unknown as PromoConfig;

describe('Categories', () => {
  const enabledPromoTabs: EnabledPromoTypes = [
    PROMO_TYPES.promotion,
    PROMO_TYPES.bonus
  ];

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseOtherSettings.mockReturnValue({
      additionalPromoCategories: [],
      isShowTagForWidgetCategory: false
    });

    mockUseUserSegmentsIncludes.mockReturnValue((segments?: unknown) => {
      const list = Array.isArray(segments) ? segments : [];
      return list.includes('seg-1');
    });

    mockUseUserInfoLoaded.mockReturnValue({ userInfoLoaded: true });
  });

  it('should render non-widget categories with correct links', () => {
    render(
      <Categories
        enabledPromoTabs={enabledPromoTabs}
        normalizedPromoTabs={makePromoConfig()}
        activeCategory={PROMO_TYPES.promotion}
      />
    );

    expect(
      screen.getByTestId(`promotions-category-${PROMO_TYPES.promotion}`)
    ).toHaveAttribute('href', `/promotions/${PROMO_TYPES.promotion}/all`);

    expect(
      screen.getByTestId(`promotions-category-${PROMO_TYPES.bonus}`)
    ).toHaveAttribute('href', `/promotions/${PROMO_TYPES.bonus}/all`);
  });

  it('should fallback tagPath to DEFAULT_ACTIVE_TAG when categories are empty', () => {
    const normalizedPromoTabs = makePromoConfig({
      promotions: {
        enabled: true,
        placeholderImage: '',
        categories: []
      }
    });

    render(
      <Categories
        enabledPromoTabs={[PROMO_TYPES.promotion]}
        normalizedPromoTabs={normalizedPromoTabs}
        activeCategory=""
      />
    );

    expect(
      screen.getByTestId(`promotions-category-${PROMO_TYPES.promotion}`)
    ).toHaveAttribute(
      'href',
      `/promotions/${PROMO_TYPES.promotion}/${DEFAULT_ACTIVE_TAG}`
    );
  });

  it('should not render widget when userInfo not loaded', () => {
    mockUseUserInfoLoaded.mockReturnValue({ userInfoLoaded: false });

    render(
      <Categories
        enabledPromoTabs={[PROMO_TYPES.widget]}
        normalizedPromoTabs={makePromoConfig()}
        activeCategory=""
      />
    );

    expect(
      screen.queryByTestId(`promotions-category-${PROMO_TYPES.widget}`)
    ).not.toBeInTheDocument();
  });

  it('should not render widget when segments do not match', () => {
    mockUseUserSegmentsIncludes.mockReturnValue(() => false);

    render(
      <Categories
        enabledPromoTabs={[PROMO_TYPES.widget]}
        normalizedPromoTabs={makePromoConfig()}
        activeCategory=""
      />
    );

    expect(
      screen.queryByTestId(`promotions-category-${PROMO_TYPES.widget}`)
    ).not.toBeInTheDocument();
  });

  it('should render widget with pathname+pageURL and titleTranslationKey', () => {
    render(
      <Categories
        enabledPromoTabs={[PROMO_TYPES.widget]}
        normalizedPromoTabs={makePromoConfig()}
        activeCategory={PROMO_TYPES.widget}
      />
    );

    const link = screen.getByTestId(
      `promotions-category-${PROMO_TYPES.widget}`
    );

    expect(link).toHaveAttribute('href', '/promotions/w');
    expect(link).toHaveTextContent('widget.title');
  });

  it('should show widget tag when isShowTagForWidgetCategory is enabled', () => {
    mockUseOtherSettings.mockReturnValue({
      additionalPromoCategories: [],
      isShowTagForWidgetCategory: true
    });

    render(
      <Categories
        enabledPromoTabs={[PROMO_TYPES.widget]}
        normalizedPromoTabs={makePromoConfig()}
        activeCategory={PROMO_TYPES.widget}
      />
    );

    expect(screen.getByText('web.lobby.widget.tag1')).toBeInTheDocument();
  });

  it('should render only enabled additional promo categories', () => {
    mockUseOtherSettings.mockReturnValue({
      isShowTagForWidgetCategory: false,
      additionalPromoCategories: [
        { iconUrl: 'i1', tag: 'tag1', title: 'title1', enabled: true },
        { iconUrl: 'i2', tag: 'tag2', title: 'title2', enabled: false }
      ]
    });

    render(
      <Categories
        enabledPromoTabs={[]}
        normalizedPromoTabs={makePromoConfig()}
        activeCategory=""
      />
    );

    expect(screen.getByText('title1')).toBeInTheDocument();
    expect(screen.getByText('tag1')).toBeInTheDocument();
    expect(screen.queryByText('title2')).not.toBeInTheDocument();
    expect(screen.queryByText('tag2')).not.toBeInTheDocument();
  });

  it('should set active color for icon when category is active', () => {
    render(
      <Categories
        enabledPromoTabs={[PROMO_TYPES.promotion]}
        normalizedPromoTabs={makePromoConfig()}
        activeCategory={PROMO_TYPES.promotion}
      />
    );

    const lastCall = (mockIcon as unknown as jest.Mock).mock.calls.at(-1);
    expect(lastCall?.[0]).toEqual(
      expect.objectContaining({ color: 'accent_color_3' })
    );
  });
});
