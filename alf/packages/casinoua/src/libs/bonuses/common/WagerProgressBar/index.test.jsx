import { render } from '@testing-library/react';
import { PROGRESS_BAR_STATES_COLORS } from '../../constants';
import WagerProgressBar from './index';

jest.mock('@alf/uikit', () => ({
  ProgressBar: ({
    currentValue,
    totalValue,
    progressColor,
    containerColor
  }) => (
    <div data-testid="progress-bar">
      <span data-testid="current-value">{currentValue}</span>
      <span data-testid="total-value">{totalValue}</span>
      <span data-testid="progress-color">{progressColor}</span>
      <span data-testid="container-color">{containerColor}</span>
    </div>
  ),
  Box: ({ children, ...props }) => <div {...props}>{children}</div>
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

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('./components/ProgressTitle', () =>
  jest.fn(({ bonus, status }) => (
    <div data-testid="progress-title">{`${bonus.outputBetTotal}/${bonus.outputMaxTotal} - ${status}`}</div>
  ))
);

describe('libs/bonuses/common/WagerProgressBar', () => {
  const mockBonus = {
    outputBetTotal: 100,
    outputMaxTotal: 500
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('does not render if isWagerEnabled = false', () => {
    const { container } = render(
      <WagerProgressBar bonus={mockBonus} isWagerEnabled={false} />
    );

    expect(container.firstChild).toBeNull();
  });

  it('render `ProgressTitle`', () => {
    const { getByTestId } = render(
      <WagerProgressBar
        bonus={mockBonus}
        isWagerEnabled={true}
        status="active"
      />
    );

    expect(getByTestId('progress-title')).toHaveTextContent('100/500 - active');
  });

  it('renders `ProgressBar` with correct values', () => {
    const { getByTestId } = render(
      <WagerProgressBar
        bonus={mockBonus}
        isWagerEnabled={true}
        status="active"
        containerColor="blue"
        classNames={{ progressBar: 'custom-class' }}
      />
    );

    expect(getByTestId('current-value')).toHaveTextContent('100');
    expect(getByTestId('total-value')).toHaveTextContent('500');
    expect(getByTestId('progress-color')).toHaveTextContent(
      PROGRESS_BAR_STATES_COLORS.active
    );
    expect(getByTestId('container-color')).toHaveTextContent('blue');
  });
});
