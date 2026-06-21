import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { SwiperCarousel } from '@alf/uikit';
import {
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus,
  NormalizedCrmDepositFundsBonus
} from '../../../types';
import { SliderContainer } from './index';

jest.mock('@alf/uikit', () => ({
  SwiperCarousel: jest.fn(({ headerComponent, children }) => (
    <div data-testid="swiper-carousel">
      <div data-testid="swiper-header">{headerComponent}</div>
      <div data-testid="swiper-slides">{children}</div>
    </div>
  ))
}));

jest.mock('./components/SliderHeader', () => ({
  SliderHeader: ({ activeBonusId }: { activeBonusId: number | null }) => (
    <div data-testid="slider-header">active:{String(activeBonusId)}</div>
  )
}));

jest.mock('./components/SliderItem', () => ({
  SliderItem: ({
    bonus,
    onClick
  }: {
    bonus: { bonusId: number; type?: string };
    onClick: (args: { bonusId: number; type: string }) => void;
  }) => (
    <button
      type="button"
      data-testid={`slider-item-${bonus.bonusId}`}
      onClick={() =>
        onClick({ bonusId: bonus.bonusId, type: bonus.type || 'unknown' })
      }
    >
      item:{bonus.bonusId}
    </button>
  )
}));

const mkBonuses = (ids: number[], type: string = 'crm') =>
  ids.map((id) => ({ bonusId: id, type })) as Array<{
    bonusId: number;
    type: string;
  }>;

describe('bonuses/src/components/BonusSlider/SliderContainer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders header and items, and passes expected props to SwiperCarousel', () => {
    const handleBonusClick = jest.fn();
    const bonuses = mkBonuses([1, 2], 'crm');

    render(
      <SliderContainer
        bonuses={
          bonuses as (
            | NormalizedCrmDepositFundsBonus
            | NormalizedBsDepositBonus
            | NormalizedCrmDepositFreeSpinBonus
          )[]
        }
        handleBonusClick={handleBonusClick}
        activeBonusId={2}
        userCurrency="USD"
      />
    );

    // Swiper wrapper exists
    expect(screen.getByTestId('swiper-carousel')).toBeInTheDocument();

    // Header shows the active bonus id
    expect(screen.getByTestId('slider-header')).toHaveTextContent('active:2');

    // Number of SliderItem mocks equals bonuses.length
    expect(screen.getAllByTestId(/slider-item-/i)).toHaveLength(2);

    // Verify SwiperCarousel was called with fixed props from the component
    const callProps = (SwiperCarousel as jest.Mock).mock.calls[0]?.[0] || {};
    expect(callProps).toEqual(
      expect.objectContaining({
        navigation: { arrows: false },
        autoPlay: false,
        animationDuration: 200,
        slidesPerView: 'auto',
        spaceBetween: 8
      })
    );
  });

  test('clicking on a SliderItem calls handleBonusClick with the item data', () => {
    const handleBonusClick = jest.fn();
    const bonuses = mkBonuses([7], 'crm');

    render(
      <SliderContainer
        bonuses={
          bonuses as (
            | NormalizedCrmDepositFundsBonus
            | NormalizedBsDepositBonus
            | NormalizedCrmDepositFreeSpinBonus
          )[]
        }
        handleBonusClick={handleBonusClick}
        activeBonusId={null}
        userCurrency="EUR"
      />
    );

    fireEvent.click(screen.getByTestId('slider-item-7'));
    expect(handleBonusClick).toHaveBeenCalledWith({ bonusId: 7, type: 'crm' });
  });

  test('renders no items when bonuses array is empty', () => {
    const handleBonusClick = jest.fn();

    render(
      <SliderContainer
        bonuses={[]}
        handleBonusClick={handleBonusClick}
        activeBonusId={null}
        userCurrency="USD"
      />
    );

    // Header exists even with empty bonuses
    expect(screen.getByTestId('slider-header')).toBeInTheDocument();

    // No slider items rendered
    expect(screen.queryAllByTestId(/slider-item-/i)).toHaveLength(0);
  });
});
