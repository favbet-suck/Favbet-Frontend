import { render, screen } from '@testing-library/react';
import { Box, ProgressBar } from '@alf/uikit';
import { progressBarStates } from '../../constants';
import { normalizedFreeSpinBonus } from '../../mocks';
import { ProgressTitle } from './components/ProgressTitle';
import { RemainFreeSpinsProgressBar } from './index';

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
  ProgressBar: jest.fn((props) => <div data-testid="progress-bar" {...props} />)
}));

jest.mock('./components/ProgressTitle', () => ({
  ProgressTitle: jest.fn(() => <div data-testid="progress-title" />)
}));

describe('RemainFreeSpinsProgressBar', () => {
  const mockBox = Box as unknown as jest.Mock;
  const mockProgressBar = ProgressBar as jest.Mock;
  const mockProgressTitle = ProgressTitle as jest.Mock;

  const mockBonus = normalizedFreeSpinBonus;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render with required bonus prop', () => {
    render(<RemainFreeSpinsProgressBar bonus={mockBonus} />);

    expect(
      screen.getByTestId('remain-free-spins-progress-bar')
    ).toBeInTheDocument();
    expect(screen.getByTestId('progress-title')).toBeInTheDocument();
    expect(screen.getByTestId('progress-bar')).toBeInTheDocument();
  });

  it('should pass correct props to Box container', () => {
    render(<RemainFreeSpinsProgressBar bonus={mockBonus} />);

    expect(mockBox).toHaveBeenCalledWith(
      {
        justify: 'center',
        align: 'center',
        direction: 'column',
        className: expect.any(String),
        'data-testid': 'remain-free-spins-progress-bar',
        'data-role': 'remain-free-spins-progress-bar',
        children: expect.any(Object)
      },
      undefined
    );
  });

  it('should pass bonus to ProgressTitle component', () => {
    render(<RemainFreeSpinsProgressBar bonus={mockBonus} />);

    expect(mockProgressTitle).toHaveBeenCalledWith(
      {
        bonus: mockBonus
      },
      undefined
    );
  });

  it('should render ProgressBar with default accent color', () => {
    render(<RemainFreeSpinsProgressBar bonus={mockBonus} />);

    expect(mockProgressBar).toHaveBeenCalledWith(
      {
        currentValue: 7,
        totalValue: 7,
        progressColor: 'accent_color_3',
        classNames: { containerClassName: expect.any(String) }
      },
      undefined
    );
  });

  it('should render ProgressBar with expired color when status is expired', () => {
    render(
      <RemainFreeSpinsProgressBar
        bonus={mockBonus}
        status={progressBarStates.EXPIRED}
      />
    );

    expect(mockProgressBar).toHaveBeenCalledWith(
      {
        currentValue: 7,
        totalValue: 7,
        progressColor: 'bg_color_5',
        classNames: { containerClassName: expect.any(String) }
      },
      undefined
    );
  });

  it('should pass through additional props to ProgressBar', () => {
    const additionalProps = {
      someCustomProp: 'value',
      anotherProp: 123
    };

    render(
      <RemainFreeSpinsProgressBar bonus={mockBonus} {...additionalProps} />
    );

    expect(mockProgressBar).toHaveBeenCalledWith(
      expect.objectContaining({
        someCustomProp: 'value',
        anotherProp: 123,
        currentValue: 7,
        totalValue: 7,
        progressColor: 'accent_color_3'
      }),
      undefined
    );
  });
});
