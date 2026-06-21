import { render, screen } from '@testing-library/react';
import { useCountdown } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { BonusCountdownTimer } from './index';

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children, ...props }) => (
    <span
      data-testid={props['data-testid']}
      data-role={props['data-role']}
      {...props}
    >
      {children}
    </span>
  )),
  Box: jest.fn(({ children, ...props }) => (
    <div data-role={props['data-role']} className={props.className} {...props}>
      {children}
    </div>
  ))
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  useCountdown: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

describe('BonusCountdownTimer', () => {
  const mockUseCountdown = useCountdown as jest.Mock;
  const mockUseI18n = useI18n as jest.Mock;
  const mockT = jest.fn();

  const defaultProps = {
    time: 86461 // 1 day, 1 hour, 1 minute, 1 second in seconds
  };

  const mockCountdownData = {
    days: '01',
    hours: '01',
    minutes: '01',
    seconds: '01'
  };

  beforeEach(() => {
    mockT.mockImplementation((key: string) => {
      const translations = {
        'web.personaloffice.bonuses.timer.days': 'Days',
        'web.personaloffice.bonuses.timer.hours': 'Hours',
        'web.personaloffice.bonuses.timer.minutes': 'Minutes',
        'web.personaloffice.bonuses.timer.seconds': 'Seconds'
      };
      return translations[key as keyof typeof translations] || key;
    });

    mockUseI18n.mockReturnValue({ t: mockT });
    mockUseCountdown.mockReturnValue(mockCountdownData);
    jest.clearAllMocks();
  });

  it('should render countdown timer with all time units', () => {
    render(<BonusCountdownTimer {...defaultProps} />);

    expect(screen.getByTestId('countdown-timer-days')).toHaveTextContent('01');
    expect(screen.getByTestId('countdown-timer-hours')).toHaveTextContent('01');
    expect(screen.getByTestId('countdown-timer-minutes')).toHaveTextContent(
      '01'
    );
    expect(screen.getByTestId('countdown-timer-seconds')).toHaveTextContent(
      '01'
    );
  });

  it('should render title when provided', () => {
    const title = 'Time to activate';
    render(<BonusCountdownTimer {...defaultProps} title={title} />);

    const titleElement = screen.getByTestId('countdown-timer-title');
    expect(titleElement).toHaveTextContent(title);
  });

  it('should not render title when not provided', () => {
    render(<BonusCountdownTimer {...defaultProps} />);

    const titleElement = screen.getByTestId('countdown-timer-title');
    expect(titleElement).toHaveTextContent('');
  });

  it('should apply custom className to container', () => {
    const customClass = 'custom-timer-class';
    const { container } = render(
      <BonusCountdownTimer {...defaultProps} className={customClass} />
    );

    const timerContainer = container.querySelector(
      '[data-role="bonus-count-down-timer"]'
    );
    expect(timerContainer).toHaveClass(customClass);
  });

  it('should call useCountdown with correct time', () => {
    const time = 12345;
    render(<BonusCountdownTimer time={time} />);

    expect(mockUseCountdown).toHaveBeenCalledWith(time);
  });

  it('should call translation function for all labels', () => {
    render(<BonusCountdownTimer {...defaultProps} />);

    expect(mockT).toHaveBeenCalledWith('web.personaloffice.bonuses.timer.days');
    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.timer.hours'
    );
    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.timer.minutes'
    );
    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.timer.seconds'
    );
  });

  it('should display different countdown values', () => {
    const customCountdownData = {
      days: '05',
      hours: '23',
      minutes: '59',
      seconds: '30'
    };
    mockUseCountdown.mockReturnValue(customCountdownData);

    render(<BonusCountdownTimer {...defaultProps} />);

    expect(screen.getByTestId('countdown-timer-days')).toHaveTextContent('05');
    expect(screen.getByTestId('countdown-timer-hours')).toHaveTextContent('23');
    expect(screen.getByTestId('countdown-timer-minutes')).toHaveTextContent(
      '59'
    );
    expect(screen.getByTestId('countdown-timer-seconds')).toHaveTextContent(
      '30'
    );
  });

  it('should display zero values correctly', () => {
    const zeroCountdownData = {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00'
    };
    mockUseCountdown.mockReturnValue(zeroCountdownData);

    render(<BonusCountdownTimer {...defaultProps} />);

    expect(screen.getByTestId('countdown-timer-days')).toHaveTextContent('00');
    expect(screen.getByTestId('countdown-timer-hours')).toHaveTextContent('00');
    expect(screen.getByTestId('countdown-timer-minutes')).toHaveTextContent(
      '00'
    );
    expect(screen.getByTestId('countdown-timer-seconds')).toHaveTextContent(
      '00'
    );
  });

  it('should render all required data attributes', () => {
    const { container } = render(<BonusCountdownTimer {...defaultProps} />);

    expect(
      container.querySelector('[data-role="bonus-count-down-timer"]')
    ).toBeInTheDocument();
    expect(
      container.querySelector('[data-role="bonus-count-down-timer-title"]')
    ).toBeInTheDocument();
    expect(
      container.querySelector(
        '[data-role="bonus-count-down-timer-data-container"]'
      )
    ).toBeInTheDocument();
    expect(
      container.querySelectorAll(
        '[data-role="bonus-count-down-timer-data-item"]'
      )
    ).toHaveLength(4);
  });

  it('should handle time prop of 0', () => {
    render(<BonusCountdownTimer time={0} />);

    expect(mockUseCountdown).toHaveBeenCalledWith(0);
  });
});
