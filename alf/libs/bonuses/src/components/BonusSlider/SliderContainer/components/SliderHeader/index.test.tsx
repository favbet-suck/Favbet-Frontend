import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus,
  NormalizedCrmDepositFundsBonus
} from '../../../../../types';
import { SliderHeader } from './index';

jest.mock('./index.module.css', () => ({
  __esModule: true,
  default: {
    container: 'container',
    navigationContainer: 'navigationContainer',
    iconContainer: 'iconContainer',
    disabledIconContainer: 'disabledIconContainer',
    navigationIcon: 'navigationIcon',
    bonusTitle: 'bonusTitle'
  }
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  AText: ({ children, ...props }: { children: React.ReactNode }) => (
    <span {...props}>{children}</span>
  )
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ t: (key: string) => key })
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ name, className }: { name: string; className?: string }) => (
    <i data-testid={`icon-${name}`} className={className}>
      {name}
    </i>
  )
}));

describe('bonuses/src/components/BonusSlider/SliderContainer/components/SliderHeader', () => {
  test('renders static i18n label with colon and active bonus title', () => {
    const bonuses = [
      { bonusId: 1, fullBonusTitle: 'Super Bonus' },
      { bonusId: 2, fullBonusTitle: 'Another Bonus' }
    ] as (
      | NormalizedCrmDepositFundsBonus
      | NormalizedBsDepositBonus
      | NormalizedCrmDepositFreeSpinBonus
    )[];

    render(
      <SliderHeader
        bonuses={bonuses}
        activeBonusId={1}
        arrowActiveStatus={{
          isLeftArrowHidden: false,
          isRightArrowHidden: false
        }}
      />
    );

    // Static label is translated as key + ':' by our mock
    expect(
      screen.getByText('web.personaloffice.deposit.bonus.deposit.bonuscarusel:')
    ).toBeInTheDocument();

    // Active bonus title is visible
    expect(screen.getByText('Super Bonus')).toBeInTheDocument();
  });

  test('falls back to nonebonuses i18n key when no matching active bonus', () => {
    const bonuses = [{ bonusId: 2, fullBonusTitle: 'Another Bonus' }] as (
      | NormalizedCrmDepositFundsBonus
      | NormalizedBsDepositBonus
      | NormalizedCrmDepositFreeSpinBonus
    )[];

    render(
      <SliderHeader
        bonuses={bonuses}
        activeBonusId={999}
        arrowActiveStatus={{
          isLeftArrowHidden: false,
          isRightArrowHidden: false
        }}
      />
    );

    expect(
      screen.getByText('web.personaloffice.deposit.bonus.deposit.nonebonuses')
    ).toBeInTheDocument();
  });

  test('clicking navigation icons invokes handlers when arrows are visible', () => {
    const onLeft = jest.fn();
    const onRight = jest.fn();

    render(
      <SliderHeader
        bonuses={[]}
        activeBonusId={null}
        arrowActiveStatus={{
          isLeftArrowHidden: false,
          isRightArrowHidden: false
        }}
        onClickArrowLeft={onLeft}
        onClickArrowRight={onRight}
      />
    );

    // Click on icons (event bubbles to parent Box with onClick)
    fireEvent.click(screen.getByTestId('icon-icons/general/nav/back-nav'));
    fireEvent.click(screen.getByTestId('icon-icons/general/nav/next-nav'));

    expect(onLeft).toHaveBeenCalledTimes(1);
    expect(onRight).toHaveBeenCalledTimes(1);
  });

  test('hidden arrows do not invoke handlers and apply disabled class', () => {
    const onLeft = jest.fn();
    const onRight = jest.fn();

    render(
      <SliderHeader
        bonuses={[]}
        activeBonusId={null}
        arrowActiveStatus={{
          isLeftArrowHidden: true,
          isRightArrowHidden: true
        }}
        onClickArrowLeft={onLeft}
        onClickArrowRight={onRight}
      />
    );

    const leftIcon = screen.getByTestId('icon-icons/general/nav/back-nav');
    const rightIcon = screen.getByTestId('icon-icons/general/nav/next-nav');

    // Parent Box should have disabled class from our CSS module mock
    expect(leftIcon.parentElement).toHaveClass('disabledIconContainer');
    expect(rightIcon.parentElement).toHaveClass('disabledIconContainer');

    // Clicks should not trigger provided handlers when hidden
    fireEvent.click(leftIcon);
    fireEvent.click(rightIcon);

    expect(onLeft).not.toHaveBeenCalled();
    expect(onRight).not.toHaveBeenCalled();
  });
});
