import { render } from '@testing-library/react';
import { progressBarStates } from '@namespace/bonuses';
import ProgressTitle from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }) => <div>{children}</div>,
  Box: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('@namespace/bonuses', () => ({
  bonusesActions: {},
  progressBarStates: {
    ACTIVE: 'active',
    DISABLED: 'disabled',
    NOT_ACTIVE: 'notActive',
    EXPIRED: 'expired',
    COMPLETED: 'completed'
  }
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn(),
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: true,
    getConvertedAmount: jest.fn().mockReturnValue({
      amounts: '100',
      currency: 'USD'
    })
  })
}));

describe('libs/bonuses/common/WagerProgressBar/components/ProgressTitle', () => {
  const mockBonus = {
    outputBetTotal: '50',
    outputMaxTotal: '100',
    currency: 'EUR',
    bonusType: 'STANDARD_BONUS',
    wageredPercent: 50
  };

  it('Renders expired message when status is EXPIRED', () => {
    const { getByText } = render(
      <ProgressTitle bonus={mockBonus} status={progressBarStates.EXPIRED} />
    );

    const expiredMessage = getByText(
      'web.personaloffice.bonuses.wagered.timeOver'
    );
    expect(expiredMessage).toBeInTheDocument();
  });

  it('Renders correct percent title based on bonusType', () => {
    const { getByText } = render(
      <ProgressTitle bonus={mockBonus} status="ACTIVE" />
    );

    const percentTitle = getByText(
      'web.personaloffice.bonuses.wagered.percent'
    );
    expect(percentTitle).toBeInTheDocument();
  });

  it('Displays correct wager progress percentage', () => {
    const { getByText } = render(
      <ProgressTitle bonus={mockBonus} status="ACTIVE" />
    );

    const percentValue = getByText(
      'web.personaloffice.bonuses.wagered.percent.value'
    );
    expect(percentValue).toBeInTheDocument();
  });
});
