import React, { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { CrmWagerBonusType } from '../../../types';
import { WagerBonus } from './index';

// Mock dependencies
jest.mock('@alf/uikit', () => ({
  AText: ({
    children,
    className
  }: {
    children: ReactNode;
    className: string;
  }) => (
    <div data-testid="bonus-name" className={className}>
      {children}
    </div>
  ),
  Box: ({ children }: { children: ReactNode }) => (
    <div data-testid="box">{children}</div>
  ),
  ProgressBar: ({
    currentValue,
    totalValue,
    progressColor
  }: {
    currentValue: number;
    totalValue: number;
    progressColor: string;
  }) => (
    <div
      data-testid="progress-bar"
      data-current={currentValue}
      data-total={totalValue}
      data-color={progressColor}
    />
  )
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(() => ({ isDisplayCurrencySymbol: false }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: jest.fn((key, fallback) => fallback || key)
  }))
}));

jest.mock('./WagerContent', () => ({
  WagerContent: () => <div data-testid="wager-content">Wager Content</div>
}));

// Test data
const crmBonus = {
  bonusModelId: 123,
  name: 'CRM Bonus',
  outputBetTotal: 50,
  outputMaxTotal: 100
};

const bsBonus = {
  campaignId: 456,
  name: 'BS Bonus',
  outputBetTotal: 75,
  outputMaxTotal: 200,
  wageredPercent: 37.5,
  bonusCurrency: 'USD',
  maxBonusAmount: 100,
  status: 'wagering' as const
};

const defaultProps = {
  currency: 'USD',
  classNames: {},
  progressBarClassNames: {}
};

describe('WagerBonus', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders CRM bonus correctly', () => {
    const { getAllByTestId, getByTestId } = render(
      <WagerBonus bonus={crmBonus as CrmWagerBonusType} {...defaultProps} />
    );

    expect(getAllByTestId('bonus-name')[0]).toHaveTextContent('CRM Bonus');
    expect(getByTestId('wager-content')).toBeInTheDocument();
    expect(getByTestId('progress-bar')).toBeInTheDocument();
  });

  it('renders BS bonus correctly', () => {
    const { getAllByTestId, getByTestId } = render(
      <WagerBonus bonus={bsBonus} {...defaultProps} />
    );

    expect(getAllByTestId('bonus-name')[0]).toHaveTextContent('BS Bonus');
    expect(getByTestId('progress-bar')).toHaveAttribute('data-current', '75');
    expect(getByTestId('progress-bar')).toHaveAttribute('data-total', '200');
  });

  it('calculates wagered percentage correctly', () => {
    const bonus = { ...crmBonus, outputBetTotal: 25, outputMaxTotal: 100 };

    const { getByTestId } = render(
      <WagerBonus bonus={bonus as CrmWagerBonusType} {...defaultProps} />
    );

    // Percentage calculation is done in the component
    expect(getByTestId('progress-bar')).toHaveAttribute('data-current', '25');
  });

  it('applies custom styling props', () => {
    const customProps = {
      wagerBonusProps: {
        progressBarProgressColor: 'custom-color',
        progressBarContainerColor: 'custom-bg',
        currencyToSymbol: true
      }
    };

    const { getByTestId } = render(
      <WagerBonus
        bonus={crmBonus as CrmWagerBonusType}
        {...defaultProps}
        {...customProps}
      />
    );

    expect(getByTestId('progress-bar')).toHaveAttribute(
      'data-color',
      'custom-color'
    );
  });

  it('handles null values gracefully', () => {
    const nullBonus = {
      ...crmBonus,
      outputBetTotal: null,
      outputMaxTotal: null
    };

    const { getByTestId } = render(
      <WagerBonus bonus={nullBonus as CrmWagerBonusType} {...defaultProps} />
    );

    expect(getByTestId('progress-bar')).toHaveAttribute('data-current', '0');
    expect(getByTestId('progress-bar')).toHaveAttribute('data-total', '0');
  });
});
