import { fireEvent, render, screen } from '@testing-library/react';
import CryptoCurrencyInfoMobile from './index';

jest.mock(
  '../CurrencyName',
  () =>
    ({ symbol, className }: { symbol: string; className: string }) => (
      <div className={className}>{symbol}</div>
    )
);

describe('CryptoCurrencyInfoMobile', () => {
  const mockCurrency = {
    symbol: 'BTC',
    minDeposit: '0.001',
    fiatCurrency: 'USD'
  };

  const mockOnClick = jest.fn();

  it('should display the correct min deposit with symbol', () => {
    render(
      <CryptoCurrencyInfoMobile currency={mockCurrency} onClick={mockOnClick} />
    );
    const minAmount = `${mockCurrency.minDeposit} ${mockCurrency.symbol}`;

    expect(screen.getByText(minAmount)).toBeInTheDocument();
  });

  it('should call onClick function when clicked', () => {
    render(
      <CryptoCurrencyInfoMobile currency={mockCurrency} onClick={mockOnClick} />
    );
    fireEvent.click(screen.getByText(mockCurrency.symbol));

    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('should handle empty minDeposit correctly', () => {
    const currencyWithoutMinDeposit = { ...mockCurrency, minDeposit: '' };
    render(
      <CryptoCurrencyInfoMobile
        currency={currencyWithoutMinDeposit}
        onClick={mockOnClick}
      />
    );

    expect(screen.getByText('-')).toBeInTheDocument();
  });

  it('should render translation text correctly', () => {
    render(
      <CryptoCurrencyInfoMobile currency={mockCurrency} onClick={mockOnClick} />
    );

    expect(
      screen.getByText('balance.crypto.currency.info.minAmount:')
    ).toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const customClassName = 'custom-class';
    render(
      <CryptoCurrencyInfoMobile
        currency={mockCurrency}
        onClick={mockOnClick}
        className={customClassName}
      />
    );

    expect(screen.getByText(mockCurrency.symbol).parentElement).toHaveClass(
      customClassName
    );
  });
});
