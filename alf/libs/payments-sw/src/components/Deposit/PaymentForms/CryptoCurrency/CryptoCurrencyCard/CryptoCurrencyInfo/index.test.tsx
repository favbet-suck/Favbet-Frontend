import { fireEvent, render, screen } from '@testing-library/react';
import CryptoCurrencyInfo from './index';

jest.mock(
  '../CurrencyName',
  () =>
    ({ symbol, className }: { symbol: string; className: string }) => (
      <div className={className}>{symbol}</div>
    )
);

jest.mock('@namespace/icons2', () => ({
  Icon: ({ name, onClick }: { name: string; onClick: () => void }) => (
    <div data-testid="icon" onClick={onClick}>
      {name}
    </div>
  )
}));

describe('CryptoCurrencyInfo', () => {
  const mockCurrency = {
    symbol: 'BTC',
    minDeposit: '0.001'
  };

  const mockOnClick = jest.fn();

  it('should display the correct min deposit with symbol', () => {
    render(
      <CryptoCurrencyInfo
        currency={mockCurrency}
        active={false}
        onClick={mockOnClick}
      />
    );
    const minAmount = `${mockCurrency.minDeposit} ${mockCurrency.symbol}`;

    expect(screen.getByText(minAmount)).toBeInTheDocument();
  });

  it('should display the correct icon for active state (arrow-up)', () => {
    render(
      <CryptoCurrencyInfo
        currency={mockCurrency}
        active={true}
        onClick={mockOnClick}
      />
    );

    expect(screen.getByTestId('icon').textContent).toBe(
      'icons/general/nav/arrow-up'
    );
  });

  it('should display the correct icon for inactive state (arrow-down)', () => {
    render(
      <CryptoCurrencyInfo
        currency={mockCurrency}
        active={false}
        onClick={mockOnClick}
      />
    );

    expect(screen.getByTestId('icon').textContent).toBe(
      'icons/general/nav/arrow-down'
    );
  });

  it('should call onClick function when clicked on the component', () => {
    render(
      <CryptoCurrencyInfo
        currency={mockCurrency}
        active={false}
        onClick={mockOnClick}
      />
    );
    fireEvent.click(screen.getByText(mockCurrency.symbol));

    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('should handle empty minDeposit correctly', () => {
    const currencyWithoutMinDeposit = { ...mockCurrency, minDeposit: '' };
    render(
      <CryptoCurrencyInfo
        currency={currencyWithoutMinDeposit}
        active={false}
        onClick={mockOnClick}
      />
    );

    expect(screen.getByText('-')).toBeInTheDocument();
  });

  it('should render translation text correctly', () => {
    render(
      <CryptoCurrencyInfo
        currency={mockCurrency}
        active={false}
        onClick={mockOnClick}
      />
    );

    expect(
      screen.getByText('balance.crypto.currency.info.minAmount:')
    ).toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const customClassName = 'custom-class';
    render(
      <CryptoCurrencyInfo
        currency={mockCurrency}
        active={false}
        onClick={mockOnClick}
        className={customClassName}
      />
    );

    expect(screen.getByText(mockCurrency.symbol).parentElement).toHaveClass(
      customClassName
    );
  });
});
