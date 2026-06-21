import React from 'react';
import { render, screen } from '@testing-library/react';
import { useDepositBonusCardContent } from '../../../../../../hooks/useDepositBonusCardContent';
import type {
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus,
  NormalizedCrmDepositFundsBonus
} from '../../../../../../types';
import { Description } from './index';

type AnyBonus =
  | NormalizedBsDepositBonus
  | NormalizedCrmDepositFreeSpinBonus
  | NormalizedCrmDepositFundsBonus;

jest.mock('../../../../index.module.css', () => ({
  __esModule: true,
  default: {
    textWrapper: 'textWrapper',
    title: 'title',
    text: 'text',
    textTitle: 'textTitle',
    red: 'red',
    blue: 'blue'
  }
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ t: (k: string) => k })
}));

jest.mock('../../../../../../hooks/useDepositBonusCardContent', () => ({
  useDepositBonusCardContent: jest.fn()
}));

const mkBonus = (): AnyBonus =>
  ({
    imageColorAccent: 'red',
    typeCheckingBonusType: 'crm'
  }) as unknown as AnyBonus;

describe('bonuses/SliderItem/Description', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders title and both description lines when provided by hook', () => {
    (useDepositBonusCardContent as unknown as jest.Mock).mockReturnValue({
      bonusTitle: 'Super Bonus',
      bonusDescriptionTitle1: 'title1',
      bonusDescriptionTitle2: 'title2',
      bonusDescriptionValue1: 'value1',
      bonusDescriptionValue2: 'value2'
    });

    render(
      <Description isActiveBonus={true} bonus={mkBonus()} userCurrency="USD" />
    );

    expect(screen.getByText('Super Bonus')).toBeInTheDocument();
    expect(screen.getByText('title1')).toBeInTheDocument();
    expect(screen.getByText('value1')).toBeInTheDocument();
    expect(screen.getByText('title2')).toBeInTheDocument();
    expect(screen.getByText('value2')).toBeInTheDocument();
  });

  test('hides description block when bonusDescriptionTitle1 is falsy', () => {
    (useDepositBonusCardContent as unknown as jest.Mock).mockReturnValue({
      bonusTitle: 'Super Bonus',
      bonusDescriptionTitle1: '',
      bonusDescriptionTitle2: 'title2',
      bonusDescriptionValue1: 'value1',
      bonusDescriptionValue2: 'value2'
    });

    render(
      <Description isActiveBonus={false} bonus={mkBonus()} userCurrency="EUR" />
    );

    expect(screen.getByText('Super Bonus')).toBeInTheDocument();
    expect(screen.queryByText('title2')).not.toBeInTheDocument();
    expect(screen.queryByText('value1')).not.toBeInTheDocument();
    expect(screen.queryByText('value2')).not.toBeInTheDocument();
  });
});
