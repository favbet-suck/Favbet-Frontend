import React from 'react';
import { render, screen } from '@testing-library/react';
import { SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { PromotionsItemWrapper } from '../../common/PromotionsItemWrapper';
import { PROMOTION_ITEM_TYPES } from '../../constants';
import { usePromotionsStore } from '../../store';
import checkIsActivePromo from '../../utils/checkIsActivePromo';
import SimilarPromotions from './SimilarPromotions';

type SimilarPromotionsProps = React.ComponentProps<typeof SimilarPromotions>;

const mockUseI18n = useI18n as unknown as jest.Mock;
const mockCheckIsActivePromo = checkIsActivePromo as unknown as jest.Mock;

const mockSwiperCarousel = SwiperCarousel as unknown as jest.Mock;
const mockPromotionsItemWrapper = PromotionsItemWrapper as unknown as jest.Mock;

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    'data-role': dataRole
  }: {
    children: React.ReactNode;
    'data-role'?: string;
  }) => (
    <div data-testid={dataRole ?? 'box'} data-role={dataRole}>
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
  SwiperCarousel: jest.fn(({ children }: { children: React.ReactNode }) => (
    <div data-testid="swiper">{children}</div>
  ))
}));

jest.mock('@namespace/device', () => {
  const actual = jest.requireActual('@namespace/device');
  return {
    ...actual,
    useGetPlatform: jest.fn(() => 'web')
  };
});

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('../../common/PromotionsItemWrapper', () => ({
  PromotionsItemWrapper: jest.fn(
    ({
      promo,
      index
    }: {
      promo: unknown;
      index: number;
      isSimilarPromo?: boolean;
      currentPromo?: string;
    }) => {
      const promoId =
        typeof promo === 'object' && promo !== null && 'promoId' in promo
          ? String((promo as { promoId: unknown }).promoId)
          : '';

      return (
        <div data-testid="promo-item" data-index={String(index)}>
          {promoId}
        </div>
      );
    }
  )
}));

jest.mock('../../utils/checkIsActivePromo', () => ({
  __esModule: true,
  default: jest.fn()
}));

jest.mock('../../store', () => {
  const actual = jest.requireActual('../../store');
  return {
    ...actual,
    promotionsActions: {
      ...actual.promotionsActions,
      FETCH_SIMILAR_PROMOTIONS_PLEX: jest.fn()
    }
  };
});

jest.mock('./index.module.css', () => ({}));

const makePromo = (promoId: string) =>
  ({
    promoId,
    enabled: true,
    type: PROMOTION_ITEM_TYPES.PROMOTION,
    showFrom: '2025-01-01',
    showTo: '2025-02-01'
  }) as unknown;

describe('SimilarPromotions', () => {
  const baseProps: SimilarPromotionsProps = {
    currentPromo: 'p-0',
    mayBeInterestedIn: [{ promoId: 'p-1' }]
  };

  const i18nState = { t: (k: string) => k, language: 'en' };

  const deviceMobileState = { isDesktop: false };
  const deviceDesktopState = { isDesktop: true };

  const promotionsStoreEmptyState = {
    promotions: [] as unknown[],
    similarPromotions: [] as unknown[]
  };
  const promotionsStoreWithPromoState = {
    promotions: [makePromo('p-1')] as unknown[],
    similarPromotions: [makePromo('p-1')] as unknown[]
  };

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseI18n.mockReturnValue(i18nState);

    useDeviceStore.setState(
      deviceMobileState as unknown as Parameters<
        typeof useDeviceStore.setState
      >[0]
    );

    usePromotionsStore.setState(
      promotionsStoreEmptyState as unknown as Parameters<
        typeof usePromotionsStore.setState
      >[0]
    );

    mockCheckIsActivePromo.mockReturnValue(true);
  });

  it('should render null when no active similar promos', () => {
    const { container } = render(<SimilarPromotions {...baseProps} />);
    expect(container.firstChild).toBeNull();
  });

  it('should render title and items when active promos exist', () => {
    usePromotionsStore.setState(
      promotionsStoreWithPromoState as unknown as Parameters<
        typeof usePromotionsStore.setState
      >[0]
    );

    render(<SimilarPromotions {...baseProps} />);

    expect(
      screen.getByTestId('promotions-similar-wrapper')
    ).toBeInTheDocument();

    expect(screen.getByTestId('promotions-similar-title')).toHaveTextContent(
      'web.promo.insterestedin.title'
    );

    expect(screen.getAllByTestId('promo-item')).toHaveLength(1);

    const lastCall = (
      mockPromotionsItemWrapper as unknown as jest.Mock
    ).mock.calls.at(-1);

    expect(lastCall?.[0]).toEqual(
      expect.objectContaining({
        index: 1,
        isSimilarPromo: true,
        currentPromo: 'p-0'
      })
    );
  });

  it('should pass desktop arrow config to SwiperCarousel when isDesktop=true', () => {
    useDeviceStore.setState(
      deviceDesktopState as unknown as Parameters<
        typeof useDeviceStore.setState
      >[0]
    );

    usePromotionsStore.setState(
      promotionsStoreWithPromoState as unknown as Parameters<
        typeof usePromotionsStore.setState
      >[0]
    );

    render(<SimilarPromotions {...baseProps} />);

    const lastCall = (mockSwiperCarousel as unknown as jest.Mock).mock.calls.at(
      -1
    );

    expect(lastCall?.[0]).toEqual(
      expect.objectContaining({
        arrow: expect.objectContaining({
          name: 'icons/general/nav/back'
        })
      })
    );
  });
});
