import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useGetImage } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import { PROMOTION_ITEM_TYPES } from '../../../constants';
import { PromotionType, SiteSettings } from '../../../store/types';
import getPromoImage from '../../../utils/getPromoImage';
import { RecentlyPromoItem } from './index';

const mockPush = jest.fn();

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    onClick,
    onMouseEnter,
    onMouseLeave,
    'data-role': dataRole
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    'data-role'?: string;
  }) => (
    <div
      data-testid={dataRole ?? 'box'}
      data-role={dataRole}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>
  ),
  AText: ({
    children,
    'data-role': dataRole
  }: {
    children: React.ReactNode;
    'data-role'?: string;
  }) => <span data-testid={dataRole ?? 'text'}>{children}</span>,
  Button: ({
    children,
    onClick,
    'data-role': dataRole
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    'data-role'?: string;
  }) => (
    <button data-testid={dataRole ?? 'button'} onClick={onClick}>
      {children}
    </button>
  )
}));

jest.mock('@namespace/common', () => ({
  ResponsiveImage: ({
    src,
    onError,
    'data-role': dataRole
  }: {
    src?: string;
    onError?: () => void;
    'data-role'?: string;
  }) => (
    <img
      alt="promoImage"
      data-testid={dataRole ?? 'img'}
      data-role={dataRole}
      src={src}
      onError={() => onError?.()}
    />
  )
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    PROMO_RECENTLY_COMPLETED: 'PROMO_RECENTLY_COMPLETED'
  },
  logAction: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useGetImage: jest.fn(),
  getThemesComponent: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  getSessionStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {
    PREV_PATHNAME: 'prev_pathname'
  },
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('../../../hooks', () => ({
  useGetPromotionPageRouteByPromoItemType: () => '/promotions'
}));

jest.mock('../../../utils/getPromoImage', () => ({
  __esModule: true,
  default: jest.fn()
}));

jest.mock('../../../common/DateTime', () => ({
  __esModule: true,
  default: () => <div data-testid="datetime" />
}));

jest.mock('./index.module.css', () => ({}));

const mockUseI18n = useI18n as unknown as jest.Mock;
const mockUseHistory = useHistory as unknown as jest.Mock;
const mockUseGetImage = useGetImage as unknown as jest.Mock;
const mockLogAction = logAction as unknown as jest.Mock;
const mockGetPromoImage = getPromoImage as unknown as jest.Mock;

const makePromo = (overrides?: Partial<PromotionType>): PromotionType => {
  const base: PromotionType = {
    _id: 'id-1',
    promoId: 'p-1',
    type: PROMOTION_ITEM_TYPES.PROMOTION,
    enabled: true,
    showTakePart: false,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '',
    showTo: '',
    titleTranslationKey: 'promo.title.key',
    desktop: {
      defaultImageLink: 'desk-default-light',
      defaultImageLinkDark: 'desk-default-dark',
      imagesPerLanguage: []
    },
    tablet: {
      defaultImageLink: 'tab-default-light',
      defaultImageLinkDark: 'tab-default-dark',
      imagesPerLanguage: []
    },
    mobile: {
      defaultImageLink: 'mob-default-light',
      defaultImageLinkDark: 'mob-default-dark',
      imagesPerLanguage: []
    },
    defaultDescriptionTranslationKey: '',
    defaultDescriptionSnippetId: '',
    settingsPerCurrency: [],
    periodStart: '2025-01-01',
    periodEnd: '2025-01-31',
    repeatEvery: 1,
    period: 'daily',
    system: 'system',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: '',
    frequency: 'once',
    limitPerPlayer: null,
    repetitionsTotal: '0',
    actionLink: undefined,
    defaultImageLink: 'base-default-light',
    defaultImageLinkDark: 'base-default-dark',
    title: undefined,
    imageLink: undefined,
    imageLinkDark: undefined
  };

  return { ...base, ...(overrides ?? {}) };
};

const makeSiteSettings = (overrides?: Partial<SiteSettings>): SiteSettings => ({
  siteConfig: { defaultCurrency: 'USD' },
  ...(overrides ?? {})
});

const renderItem = (params?: {
  promo?: PromotionType;
  index?: number;
  pathTag?: string;
  settings?: SiteSettings;
}) => {
  const promo = params?.promo ?? makePromo();
  const index = params?.index ?? 1;
  const pathTag = params?.pathTag ?? 'all';
  const settings = params?.settings ?? makeSiteSettings();

  return render(
    <SiteSettingsContext.Provider value={[settings]}>
      <RecentlyPromoItem promo={promo} index={index} pathTag={pathTag} />
    </SiteSettingsContext.Provider>
  );
};

describe('RecentlyPromoItem', () => {
  const deviceMobileState = {
    isDesktopDevice: false,
    realPageType: 'desktop'
  };

  const deviceDesktopState = {
    isDesktopDevice: true,
    realPageType: 'desktop'
  };

  const userStateNoCurrency = {
    wallet: { currency: null }
  };

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseHistory.mockReturnValue({ push: mockPush });

    useDeviceStore.setState(
      deviceMobileState as unknown as Parameters<
        typeof useDeviceStore.setState
      >[0]
    );

    useUserStore.setState(
      userStateNoCurrency as unknown as Parameters<
        typeof useUserStore.setState
      >[0]
    );

    mockUseI18n.mockReturnValue({
      t: (key: string) => key,
      language: 'en'
    });

    mockUseGetImage.mockReturnValue(
      (light?: string, dark?: string) => light ?? dark ?? ''
    );

    mockGetPromoImage.mockReturnValue('recent-img');
  });

  it('should render title, image and DateTime', () => {
    renderItem();

    expect(screen.getByTestId('promotions-item-title')).toHaveTextContent(
      'promo.title.key'
    );
    expect(screen.getByTestId('promotions-item-image')).toBeInTheDocument();
    expect(screen.getByTestId('datetime')).toBeInTheDocument();
  });

  it('should log action and push on click for non-desktop (mobile)', () => {
    renderItem({ index: 3, pathTag: 'tag-x' });

    fireEvent.click(screen.getByTestId('promotions-item'));

    expect(mockLogAction).toHaveBeenCalledWith(
      LOG_ACTIONS.PROMO_RECENTLY_COMPLETED,
      expect.objectContaining({
        index: 3,
        promoId: 'p-1',
        periodEnd: '2025-01-31',
        promoCategory: 'tag-x'
      })
    );

    expect(mockPush).toHaveBeenCalledWith('/promotions/p-1');
  });

  it('should show layout button on hover for desktop and click it', () => {
    useDeviceStore.setState(
      deviceDesktopState as unknown as Parameters<
        typeof useDeviceStore.setState
      >[0]
    );

    renderItem();

    expect(
      screen.queryByTestId('promotions-item-layout')
    ).not.toBeInTheDocument();

    fireEvent.mouseEnter(screen.getByTestId('promotions-item'));
    expect(screen.getByTestId('promotions-item-layout')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('promotions-item-layout-btn'));
    expect(mockPush).toHaveBeenCalledWith('/promotions/p-1');
  });

  it('should fallback to default image after image error', async () => {
    renderItem();

    expect(screen.getByTestId('promotions-item-image')).toHaveAttribute(
      'src',
      'recent-img'
    );

    fireEvent.error(screen.getByTestId('promotions-item-image'));

    await waitFor(() => {
      expect(screen.getByTestId('promotions-item-image')).toHaveAttribute(
        'src',
        'desk-default-light'
      );
    });
  });
});
