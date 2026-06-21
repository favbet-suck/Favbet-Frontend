import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus,
  NormalizedCrmDepositFundsBonus
} from '../../../../../types';
import { SliderItem } from './index';

jest.mock('../../../index.module.css', () => ({
  __esModule: true,
  default: {
    itemContainer: 'itemContainer',
    activeBonus: 'activeBonus',
    image: 'image',
    red: 'red',
    blue: 'blue'
  }
}));

jest.mock('@namespace/themes', () => ({
  ...jest.requireActual('@namespace/themes'),
  useGetImage: () => () => 'bonusPlaceholderLight'
}));

jest.mock('../../../../../hooks/useBonusImageUrl', () => ({
  useBonusImageUrl: () => ({
    accentImageUrl: 'accent.png',
    defaultImageUrl: 'default.png'
  })
}));

jest.mock('../../../../../constants', () => ({
  BONUS_SLIDER_BONUS_TYPES: { DEFAULT: 'default' }
}));

jest.mock('./Description', () => ({
  Description: ({ isActiveBonus }: { isActiveBonus: boolean }) => (
    <div data-testid="description">active:{String(isActiveBonus)}</div>
  )
}));

// Helpers to craft bonuses
const mkDefaultBonus = (id: number) =>
  ({
    bonusId: id,
    type: 'default',
    imageColorAccent: 'red',
    typeCheckingBonusType: 'crm'
  }) as unknown as
    | NormalizedBsDepositBonus
    | NormalizedCrmDepositFreeSpinBonus
    | NormalizedCrmDepositFundsBonus;

const mkCrmBonus = (id: number) =>
  ({
    bonusId: id,
    type: 'crm',
    imageColorAccent: 'blue',
    typeCheckingBonusType: 'crm'
  }) as unknown as
    | NormalizedBsDepositBonus
    | NormalizedCrmDepositFreeSpinBonus
    | NormalizedCrmDepositFundsBonus;

const mkBsSelectedBonus = (id: number) =>
  ({
    bonusId: id,
    type: 'bs',
    imageColorAccent: 'red',
    typeCheckingBonusType: 'bs',
    isSelectedDeposit: true
  }) as unknown as
    | NormalizedBsDepositBonus
    | NormalizedCrmDepositFreeSpinBonus
    | NormalizedCrmDepositFundsBonus;

describe('bonuses/src/components/BonusSlider/SliderContainer/components/SliderItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('active when DEFAULT and no activeBonusId: uses accent image and active classes', () => {
    const onClick = jest.fn();
    const bonus = mkDefaultBonus(10);

    render(
      <SliderItem
        bonus={bonus}
        activeBonusId={null}
        onClick={onClick}
        userCurrency="USD"
      />
    );

    // Description indicates active
    expect(screen.getByTestId('description')).toHaveTextContent('active:true');

    const container = screen.getByTestId('description')
      .parentElement as HTMLElement;
    expect(container).toHaveClass('itemContainer');
    expect(container).toHaveClass('activeBonus');
    expect(container).toHaveClass('red');

    const img = screen.getByAltText(
      'bonus_slider_item_background'
    ) as HTMLImageElement;
    expect(img.src).toContain('accent.png');
  });

  test('inactive when CRM and no match: uses default image and no active class', () => {
    const onClick = jest.fn();
    const bonus = mkCrmBonus(11);

    render(
      <SliderItem
        bonus={bonus}
        activeBonusId={null}
        onClick={onClick}
        userCurrency="EUR"
      />
    );

    expect(screen.getByTestId('description')).toHaveTextContent('active:false');

    const container = screen.getByTestId('description')
      .parentElement as HTMLElement;
    expect(container).toHaveClass('itemContainer');
    expect(container).not.toHaveClass('activeBonus');

    const img = screen.getByAltText(
      'bonus_slider_item_background'
    ) as HTMLImageElement;
    expect(img.src).toContain('default.png');
  });

  test('active when activeBonusId matches bonusId: uses accent image', () => {
    const onClick = jest.fn();
    const bonus = mkCrmBonus(12);

    render(
      <SliderItem
        bonus={bonus}
        activeBonusId={12}
        onClick={onClick}
        userCurrency="USD"
      />
    );

    expect(screen.getByTestId('description')).toHaveTextContent('active:true');
    const img = screen.getByAltText(
      'bonus_slider_item_background'
    ) as HTMLImageElement;
    expect(img.src).toContain('accent.png');
  });

  test('active when bs selected deposit: uses accent image and active classes', () => {
    const onClick = jest.fn();
    const bonus = mkBsSelectedBonus(13);

    render(
      <SliderItem
        bonus={bonus}
        activeBonusId={null}
        onClick={onClick}
        userCurrency="USD"
      />
    );

    expect(screen.getByTestId('description')).toHaveTextContent('active:true');
    const container = screen.getByTestId('description')
      .parentElement as HTMLElement;
    expect(container).toHaveClass('activeBonus');
    const img = screen.getByAltText(
      'bonus_slider_item_background'
    ) as HTMLImageElement;
    expect(img.src).toContain('accent.png');
  });

  test('clicking container triggers onClick with bonusId and type', () => {
    const onClick = jest.fn();
    const bonus = mkCrmBonus(20);

    render(
      <SliderItem
        bonus={bonus}
        activeBonusId={null}
        onClick={onClick}
        userCurrency="USD"
      />
    );

    // Click anywhere in container: use description ancestor which is the container
    const container = screen.getByTestId('description')
      .parentElement as HTMLElement;
    fireEvent.click(container);

    expect(onClick).toHaveBeenCalledWith({ bonusId: 20, type: 'crm' });
  });

  test('image error switches to placeholder url from theme getter', () => {
    const onClick = jest.fn();
    const bonus = mkCrmBonus(30);

    render(
      <SliderItem
        bonus={bonus}
        activeBonusId={null}
        onClick={onClick}
        userCurrency="USD"
      />
    );

    const img = screen.getByAltText(
      'bonus_slider_item_background'
    ) as HTMLImageElement;
    // Trigger error event
    fireEvent.error(img);

    // After error, src should switch to placeholder path
    expect(img.src).toContain('/images/bonuses/bonusPlaceholderLight.png');
  });
});
