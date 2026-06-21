import { render, screen } from '@testing-library/react';
import { Box, ProgressBar } from '@alf/uikit';
import { PROGRESS_BAR_STATES_COLORS } from '../../constants';
import {
  doubleNormalizedBsFundsBonus,
  normalizedCrmFundsBonusDetails
} from '../../mocks';
import ProgressTitle from './components/ProgressTitle';
import { WagerProgressBar } from './index';

jest.mock('@alf/uikit', () => ({
  Box: jest.fn(({ children, ...props }) => (
    <div
      data-testid={props['data-testid']}
      data-role={props['data-role']}
      {...props}
    >
      {children}
    </div>
  )),
  ProgressBar: jest.fn(() => <div data-testid="progress-bar" />)
}));

jest.mock('./components/ProgressTitle', () =>
  jest.fn(() => <div data-testid="progress-title" />)
);

describe('WagerProgressBar', () => {
  const mockBox = Box as unknown as jest.Mock;
  const mockProgressBar = ProgressBar as unknown as jest.Mock;
  const mockProgressTitle = ProgressTitle as unknown as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render with CRM bonus data when wager is enabled', () => {
    render(
      <WagerProgressBar
        bonus={normalizedCrmFundsBonusDetails}
        isWagerEnabled={true}
      />
    );

    expect(screen.getByTestId('wager-progress-bar')).toBeInTheDocument();
  });

  it('should return null when wager is not enabled', () => {
    const { container } = render(
      <WagerProgressBar
        bonus={normalizedCrmFundsBonusDetails}
        isWagerEnabled={false}
      />
    );

    expect(container.firstChild).toBeNull();
  });

  it('should pass correct props to Box container', () => {
    render(
      <WagerProgressBar
        bonus={normalizedCrmFundsBonusDetails}
        isWagerEnabled={true}
        status="inProgress"
      />
    );

    expect(mockBox).toHaveBeenCalledWith(
      {
        justify: 'center',
        align: 'center',
        direction: 'column',
        'data-testid': 'wager-progress-bar',
        'data-role': 'wager-progress-bar',
        className: expect.stringContaining('progressBarWrapper'),
        children: expect.any(Object)
      },
      undefined
    );
  });

  it('should pass correct props to ProgressTitle', () => {
    render(
      <WagerProgressBar
        bonus={doubleNormalizedBsFundsBonus}
        isWagerEnabled={true}
        status="expired"
      />
    );

    expect(mockProgressTitle).toHaveBeenCalledWith(
      {
        bonus: doubleNormalizedBsFundsBonus,
        status: 'expired'
      },
      undefined
    );
  });

  it('should pass correct props to ProgressBar with CRM data', () => {
    render(
      <WagerProgressBar
        bonus={normalizedCrmFundsBonusDetails}
        isWagerEnabled={true}
        status="inProgress"
        className="custom-class"
      />
    );

    expect(mockProgressBar).toHaveBeenCalledWith(
      {
        currentValue: 0,
        totalValue: 0,
        progressColor: PROGRESS_BAR_STATES_COLORS.inProgress,
        classNames: {
          containerClassName: expect.stringContaining('custom-class')
        }
      },
      undefined
    );
  });

  it('should pass correct props to ProgressBar with BS data', () => {
    render(
      <WagerProgressBar
        bonus={doubleNormalizedBsFundsBonus}
        isWagerEnabled={true}
      />
    );

    expect(mockProgressBar).toHaveBeenCalledWith(
      {
        currentValue: 70.5,
        totalValue: 100.2,
        progressColor: PROGRESS_BAR_STATES_COLORS[''],
        classNames: {
          containerClassName: expect.any(String)
        }
      },
      undefined
    );
  });

  it('should handle additional props passthrough', () => {
    const additionalProps = {
      'data-custom': 'value',
      customProp: 'test'
    };

    render(
      <WagerProgressBar
        bonus={normalizedCrmFundsBonusDetails}
        isWagerEnabled={true}
        {...additionalProps}
      />
    );

    expect(mockProgressBar).toHaveBeenCalledWith(
      expect.objectContaining(additionalProps),
      undefined
    );
  });

  it('should handle undefined status gracefully', () => {
    render(
      <WagerProgressBar
        bonus={normalizedCrmFundsBonusDetails}
        isWagerEnabled={true}
      />
    );

    expect(mockProgressBar).toHaveBeenCalledWith(
      expect.objectContaining({
        progressColor: PROGRESS_BAR_STATES_COLORS['']
      }),
      undefined
    );
  });
});
