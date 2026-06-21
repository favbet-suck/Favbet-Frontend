import { render } from '@testing-library/react';
import { progressBarStates } from '@namespace/bonuses';
import { RemainFreeSpinsProgressBar } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }) => <div>{children}</div>,
  Box: ({ children, ...props }) => <div {...props}>{children}</div>,
  ProgressBar: ({ children, ...props }) => (
    <div data-testid="progress-bar" {...props} />
  )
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

jest.mock('./components/ProgressTitle', () =>
  jest.fn(() => <div data-testid="progress-title" />)
);

describe('libs/bonuses/common/RemainFreeSpinsProgressBar', () => {
  const mockBonus = {
    remainCount: 5,
    freespinCount: 10
  };

  const mockProps = { testProp: 'testValue' };

  it('should render ProgressTitle correctly', () => {
    const { getByTestId } = render(
      <RemainFreeSpinsProgressBar
        bonus={mockBonus}
        status="ACTIVE"
        {...mockProps}
      />
    );

    const progressTitle = getByTestId('progress-title');
    expect(progressTitle).toBeInTheDocument();
  });

  it('should render ProgressBar with correctly props', () => {
    const { getByTestId } = render(
      <RemainFreeSpinsProgressBar
        bonus={mockBonus}
        status={progressBarStates.EXPIRED}
        {...mockProps}
      />
    );

    const progressBar = getByTestId('progress-bar');

    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveAttribute('currentValue', '5');
    expect(progressBar).toHaveAttribute('totalValue', '10');
    expect(progressBar).toHaveAttribute('progressColor', 'bg_color_5');
  });

  it('should render the correct progressColor for NOT EXPIRED status', () => {
    const { getByTestId } = render(
      <RemainFreeSpinsProgressBar
        bonus={mockBonus}
        status="ACTIVE"
        {...mockProps}
      />
    );

    const progressBar = getByTestId('progress-bar');

    expect(progressBar).toHaveAttribute('progressColor', 'accent_color_3');
  });
});
