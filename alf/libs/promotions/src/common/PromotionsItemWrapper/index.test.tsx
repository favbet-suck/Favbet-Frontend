import '@testing-library/jest-dom';

import React, { PropsWithChildren } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { logAction, useLogAmplitude } from '@namespace/analytics';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import type { PromoItemWrapperProps } from '../../store/types';
import { PromotionsItemWrapper } from './index';

const mockPush = jest.fn();
const mockLogAmplitude = jest.fn();

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    ...props
  }: PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>) => (
    <div {...props}>{children}</div>
  ),
  Button: ({
    children,
    onClick,
    ...props
  }: PropsWithChildren<React.ButtonHTMLAttributes<HTMLButtonElement>>) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  )
}));

jest.mock('@namespace/common', () => ({
  ResponsiveImage: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <img alt="promoImage" {...props} />
  )
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key,
    language: 'en'
  })
}));

jest.mock('@namespace/helpers', () => ({
  getCountryIdFromCookie: () => 'UA',
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    BANNER_OPEN: 'BANNER_OPEN',
    PROMO_CLICK: 'PROMO_CLICK',
    PROMO_SIMILAR_CLICK: 'PROMO_SIMILAR_CLICK'
  },
  logAction: jest.fn(),
  useLogAmplitude: jest.fn()
}));

jest.mock('@namespace/cms', () => {
  const ReactActual = jest.requireActual<typeof import('react')>('react');

  return {
    useGeneralRoutes: () => ({
      promotion: '/promotions'
    }),
    SiteSettingsContext: ReactActual.createContext(null)
  };
});

jest.mock('@namespace/themes', () => ({
  useThemeComponents: () => ({}),
  useGetImage: () => (light?: string, dark?: string) =>
    dark || light || 'default-image.png',
  getThemesComponent: jest.fn()
}));

jest.mock('../../hooks', () => ({
  useGetPromotionPageRouteByPromoItemType: () => '/promotions'
}));

jest.mock('../../utils/getPromoImage', () => jest.fn(() => 'promo-image.png'));

jest.mock('./component/PromoItem', () => ({
  PromoItem: () => <div data-testid="promo-item" />
}));

const mockedUseDeviceStore = jest.mocked(useDeviceStore);

const mockPromo = {
  promoId: 'promo-1',
  titleTranslationKey: 'promo.title',
  defaultImageLink: 'img.png',
  defaultImageLinkDark: 'img-dark.png',
  settingsPerCurrency: [],
  imagesPerLanguage: [],
  type: 'PROMOTION'
} as unknown as PromoItemWrapperProps['promo'];

const mockSiteSettings = [
  {
    promoTags: [],
    siteConfig: {
      defaultCurrency: 'USD'
    }
  }
];

const renderComponent = (props: Partial<PromoItemWrapperProps> = {}) => {
  mockedUseDeviceStore.mockReturnValue({
    isMobile: false,
    isDesktopDevice: true,
    realPageType: 'desktop'
  });

  (useHistory as jest.Mock).mockReturnValue({
    push: mockPush
  });

  (useLogAmplitude as jest.Mock).mockReturnValue(mockLogAmplitude);

  return render(
    <SiteSettingsContext.Provider value={mockSiteSettings}>
      <PromotionsItemWrapper promo={mockPromo} index={1} {...props} />
    </SiteSettingsContext.Provider>
  );
};

describe('PromotionsItemWrapper', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    useUserStore.setState({
      activeWalletFields: {
        currency: 'USD'
      }
    } as unknown as Record<string, unknown>);
  });

  it('should render promo item', () => {
    renderComponent();

    expect(screen.getByTestId('promo-item')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'promoImage' })).toBeInTheDocument();
  });

  it('should navigate to promo page on click', () => {
    renderComponent();

    fireEvent.click(screen.getByRole('img'));

    expect(mockPush).toHaveBeenCalledWith('/promotions/promo-1');
  });

  it('should log banner open and promo click', () => {
    renderComponent();

    fireEvent.click(screen.getByRole('img'));

    expect(mockLogAmplitude).toHaveBeenCalledWith(
      expect.objectContaining({
        actionName: 'BANNER_OPEN'
      })
    );

    expect(logAction).toHaveBeenCalledWith(
      'PROMO_CLICK',
      expect.objectContaining({
        promoId: 'promo-1',
        location: 'UA'
      })
    );
  });

  it('should show layout on hover for desktop', () => {
    renderComponent();

    const container = screen
      .getByRole('img')
      .closest('[data-role="promotions-item"]')!;

    fireEvent.mouseEnter(container);

    expect(screen.getByRole('img').className).toContain('imageScaled');
  });

  it('should not navigate automatically for similar promo', () => {
    renderComponent({ isSimilarPromo: true });

    fireEvent.click(screen.getByRole('img'));

    expect(mockPush).not.toHaveBeenCalled();
  });

  it('should navigate when clicking terms button for similar promo', async () => {
    renderComponent({ isSimilarPromo: true });

    const container = screen
      .getByRole('img')
      .closest('[data-role="promotions-item"]')!;

    fireEvent.mouseEnter(container);

    const button = await screen.findByRole('button');

    fireEvent.click(button);

    expect(mockPush).toHaveBeenCalledWith('/promotions/promo-1');
  });
});
