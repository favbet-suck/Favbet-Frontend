import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { RemainingLimit } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((msg) => msg),
    language: 'ua'
  })
}));

jest.mock('./components/Timer', () => ({
  Timer: ({ periodEndDt }: { periodEndDt: string | number }) => (
    <div data-testid="timer">Timer: {periodEndDt}</div>
  )
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  AText: ({ children }: { children: ReactNode }) => <span>{children}</span>,
  ProgressBar: ({
    currentValue,
    totalValue,
    ...props
  }: {
    currentValue: string;
    totalValue: string;
  }) => (
    <div data-testid="progress" {...props}>
      Remaining: {currentValue}/{totalValue}
    </div>
  )
}));

describe('RemainingLimit', () => {
  it('clamps visibleAmountLimit to amount when availableAmount > amount', () => {
    const { getByText } = render(
      <RemainingLimit
        limit={{ amount: 100, availableAmount: 150, periodEndDt: '' }}
        units="USD"
      />
    );

    expect(getByText('100 / 100 USD')).toBeInTheDocument();
  });
  it('sets spentAmount to 0 when availableAmount > amount', () => {
    const { getByText } = render(
      <RemainingLimit
        limit={{ amount: 100, availableAmount: 150, periodEndDt: '' }}
        units="USD"
      />
    );

    expect(getByText('Remaining: 0/100')).toBeInTheDocument();
  });
  it('sets visibleAmountLimit to 0 when availableAmount <= 0', () => {
    const { getByText } = render(
      <RemainingLimit
        limit={{ amount: 100, availableAmount: -10, periodEndDt: '' }}
        units="USD"
      />
    );

    expect(getByText('0 / 100 USD')).toBeInTheDocument();
  });
  it('sets spentAmount equal to amount when availableAmount <= 0', () => {
    const { getByText } = render(
      <RemainingLimit
        limit={{ amount: 100, availableAmount: -10, periodEndDt: '' }}
        units="USD"
      />
    );

    expect(getByText('Remaining: 100/100')).toBeInTheDocument();
  });
  it('renders remaining limit with numeric units', () => {
    const { getByText } = render(
      <RemainingLimit
        limit={{ amount: 100, availableAmount: 80, periodEndDt: '' }}
        units="USD"
      />
    );
    const result = getByText('web.responsiblegambling.remaining');

    expect(result).toBeInTheDocument();
  });

  it('renders remaining limit with time unitType', () => {
    const { getByText } = render(
      <RemainingLimit
        limit={{ amount: 7200, availableAmount: 3600, periodEndDt: '' }}
        unitType="time"
      />
    );
    const result = getByText('1h 0m/2h 0m');

    expect(result).toBeInTheDocument();
  });

  it('renders renew text and timer when limit reached', () => {
    const { getByText } = render(
      <RemainingLimit
        limit={{ amount: 100, availableAmount: 0, periodEndDt: 12345 }}
      />
    );
    const result = getByText('web.responsiblegambling.renew');

    expect(result).toBeInTheDocument();
  });
});
