import React from 'react';
import { render } from '@testing-library/react';
import { WagerContent } from './WagerContent';

// Mock dependencies
jest.mock('@alf/uikit', () => ({
  AText: ({
    children,
    className
  }: {
    children: React.ReactNode;
    className: string;
  }) => (
    <div data-testid="atext" className={className}>
      {children}
    </div>
  )
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    c: {
      formatCurrencySymbol: jest.fn((currency: string) =>
        currency === 'USD' ? '$' : currency
      )
    }
  }))
}));

describe('WagerContent', () => {
  const defaultProps = {
    wagerOptions: 'test-class',
    outputBetTotal: 50,
    outputMaxTotal: 100,
    currencyToSymbol: false,
    currency: 'USD',
    isDisplayCurrencySymbol: false
  };

  it('renders with currency code', () => {
    const { getByTestId } = render(<WagerContent {...defaultProps} />);

    expect(getByTestId('atext')).toHaveTextContent('(50 / 100 USD)');
    expect(getByTestId('atext')).toHaveClass('test-class');
  });

  it('displays currency symbol when currencyToSymbol is true', () => {
    const { getByTestId } = render(
      <WagerContent {...defaultProps} currencyToSymbol={true} />
    );

    expect(getByTestId('atext')).toHaveTextContent('(50 / 100 $)');
  });

  it('displays currency symbol when isDisplayCurrencySymbol is true', () => {
    const { getByTestId } = render(
      <WagerContent {...defaultProps} isDisplayCurrencySymbol={true} />
    );

    expect(getByTestId('atext')).toHaveTextContent('(50 / 100 $)');
  });

  it('handles different bet values', () => {
    const { getByTestId } = render(
      <WagerContent
        {...defaultProps}
        outputBetTotal={25}
        outputMaxTotal={200}
      />
    );

    expect(getByTestId('atext')).toHaveTextContent('(25 / 200 USD)');
  });
});
