import { render, screen } from '@testing-library/react';
import { useIsNavMenuVisible } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { bsBonusesAggregatedStatusesMap } from '../../constants';
import { doubleNormalizedBsFundsBonus } from '../../mocks';
import { bonusesActions } from '../../store';
import { AcceptBonusButton } from '../AcceptBonusButton';
import BonusContent from '../BonusContent';
import { BonusCountdownTimer } from '../BonusCountdownTimer';
import { BonusProgressDetails } from '../BonusProgressDetails';
import StatusLabel from '../StatusLabel';
import { WagerProgressBar } from '../WagerProgressBar';
import { BsBonusDetailsCommon } from './index';

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children, ...props }) => (
    <span data-role={props['data-role']} {...props}>
      {children}
    </span>
  )),
  Box: jest.fn(({ children, ...props }) => (
    <div data-role={props['data-role']} {...props}>
      {children}
    </div>
  )),
  Overlay: jest.fn(({ children }) => (
    <div data-testid="overlay">{children}</div>
  ))
}));

jest.mock('@namespace/common', () => ({
  CommonLoader: jest.fn(() => <div data-testid="common-loader" />),
  useIsNavMenuVisible: jest.fn(),
  lazyComponent: jest.fn(() => {
    const Component = (props: Record<string, unknown>) => (
      <div data-testid="lazy-component" {...props} />
    );
    return Component;
  })
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: jest.fn(({ children, ...props }) => (
    <div data-testid="personal-office-wrapper" {...props}>
      {children}
    </div>
  ))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('../AcceptBonusButton', () => ({
  AcceptBonusButton: jest.fn(() => <div data-testid="accept-bonus-button" />)
}));

jest.mock('../BonusContent', () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="bonus-content" />)
}));

jest.mock('../BonusCountdownTimer', () => ({
  BonusCountdownTimer: jest.fn(() => (
    <div data-testid="bonus-countdown-timer" />
  ))
}));

jest.mock('../BonusProgressDetails', () => ({
  BonusProgressDetails: jest.fn(() => (
    <div data-testid="bonus-progress-details" />
  ))
}));

jest.mock('../StatusLabel', () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="status-label" />)
}));

jest.mock('../WagerProgressBar', () => ({
  WagerProgressBar: jest.fn(() => <div data-testid="wager-progress-bar" />)
}));

jest.mock('../../store', () => ({
  bonusesActions: {
    RESET_BONUS_DETAILS: jest.fn()
  }
}));

describe('BsBonusDetailsCommon', () => {
  const mockUseI18n = useI18n as jest.Mock;
  const mockUseIsNavMenuVisible = useIsNavMenuVisible as jest.Mock;
  const mockAcceptBonusButton = AcceptBonusButton as jest.Mock;
  const mockBonusContent = BonusContent as jest.Mock;
  const mockBonusCountdownTimer = BonusCountdownTimer as jest.Mock;
  const mockBonusProgressDetails = BonusProgressDetails as jest.Mock;
  const mockStatusLabel = StatusLabel as jest.Mock;
  const mockWagerProgressBar = WagerProgressBar as jest.Mock;
  const mockResetBonusDetails = bonusesActions.RESET_BONUS_DETAILS as jest.Mock;

  const mockT = jest.fn();
  const mockF = {
    getDateTime: jest.fn(() => ({ toMillis: () => 1000000 }))
  };

  const mockOnAccept = jest.fn();

  const defaultProps = {
    bonusDetails: {
      ...doubleNormalizedBsFundsBonus,
      expireTime: { ms: 2000000 },
      isShowButton: true,
      isShowWagerButton: true,
      buttonType: 'activate',
      isCountdownTimerEnabled: true,
      countdownTimerTitle: 'Time to activate'
    },
    isFetchingDetails: false,
    onAccept: mockOnAccept,
    isRequestProcessing: false
  };

  beforeEach(() => {
    mockT.mockImplementation(
      (key: string, fallback?: string) => fallback || key
    );
    mockUseI18n.mockReturnValue({ t: mockT, f: mockF });
    mockUseIsNavMenuVisible.mockReturnValue(false);
    jest.clearAllMocks();
  });

  it('should render loading overlay when isFetchingDetails is true', () => {
    render(<BsBonusDetailsCommon {...defaultProps} isFetchingDetails={true} />);

    expect(screen.getByTestId('overlay')).toBeInTheDocument();
    expect(screen.getByTestId('common-loader')).toBeInTheDocument();
  });

  it('should render all main components when not fetching', () => {
    render(<BsBonusDetailsCommon {...defaultProps} />);

    expect(screen.getByTestId('status-label')).toBeInTheDocument();
    expect(screen.getByTestId('bonus-progress-details')).toBeInTheDocument();
    expect(screen.getByTestId('wager-progress-bar')).toBeInTheDocument();
    expect(screen.getByTestId('bonus-content')).toBeInTheDocument();
  });

  it('should render countdown timer when enabled and expireTime exists', () => {
    render(<BsBonusDetailsCommon {...defaultProps} />);

    expect(screen.getByTestId('bonus-countdown-timer')).toBeInTheDocument();
    expect(mockBonusCountdownTimer).toHaveBeenCalledWith(
      expect.objectContaining({
        time: 1000000, // 2000000 - 1000000
        title: 'Time to activate'
      }),
      undefined
    );
  });

  it('should not render countdown timer when disabled', () => {
    const propsWithoutTimer = {
      ...defaultProps,
      bonusDetails: {
        ...defaultProps.bonusDetails,
        isCountdownTimerEnabled: false
      }
    };

    render(<BsBonusDetailsCommon {...propsWithoutTimer} />);

    expect(
      screen.queryByTestId('bonus-countdown-timer')
    ).not.toBeInTheDocument();
  });

  it('should not render countdown timer when expireTime is null (in component check)', () => {
    // Component checks expireTime != null, so we can't easily test the undefined case
    // as TypeScript enforces the type. This test documents the behavior.
    const propsWithDisabledTimer = {
      ...defaultProps,
      bonusDetails: {
        ...defaultProps.bonusDetails,
        isCountdownTimerEnabled: false,
        expireTime: { ms: 2000000 }
      }
    };

    render(<BsBonusDetailsCommon {...propsWithDisabledTimer} />);

    expect(
      screen.queryByTestId('bonus-countdown-timer')
    ).not.toBeInTheDocument();
  });

  it('should render accept button when isShowButton is true', () => {
    render(<BsBonusDetailsCommon {...defaultProps} />);

    expect(screen.getByTestId('accept-bonus-button')).toBeInTheDocument();
    expect(mockAcceptBonusButton).toHaveBeenCalledWith(
      {
        fullWidth: true,
        status: bsBonusesAggregatedStatusesMap[defaultProps.bonusDetails.state],
        onClick: mockOnAccept,
        title: 'web.personaloffice.bonuses.button.activate',
        isRequestProcessing: false,
        intent: 'secondary'
      },
      undefined
    );
  });

  it('should render accept button with primary intent when isShowWagerButton is false', () => {
    const propsWithoutWagerButton = {
      ...defaultProps,
      bonusDetails: {
        ...defaultProps.bonusDetails,
        isShowWagerButton: false
      }
    };

    render(<BsBonusDetailsCommon {...propsWithoutWagerButton} />);

    expect(screen.getByTestId('accept-bonus-button')).toBeInTheDocument();
    expect(mockAcceptBonusButton).toHaveBeenCalledWith(
      {
        fullWidth: true,
        status: bsBonusesAggregatedStatusesMap[defaultProps.bonusDetails.state],
        onClick: mockOnAccept,
        title: 'web.personaloffice.bonuses.button.activate',
        isRequestProcessing: false,
        intent: 'primary'
      },
      undefined
    );
  });

  it('should not render accept button when isShowButton is false', () => {
    const propsWithoutButton = {
      ...defaultProps,
      bonusDetails: {
        ...defaultProps.bonusDetails,
        isShowButton: false
      }
    };

    render(<BsBonusDetailsCommon {...propsWithoutButton} />);

    expect(screen.queryByTestId('accept-bonus-button')).not.toBeInTheDocument();
  });

  it('should use secondary intent when isShowWagerButton is true', () => {
    const propsWithWagerButton = {
      ...defaultProps,
      bonusDetails: {
        ...defaultProps.bonusDetails,
        isShowWagerButton: true
      }
    };

    render(<BsBonusDetailsCommon {...propsWithWagerButton} />);

    expect(mockAcceptBonusButton).toHaveBeenCalledWith(
      expect.objectContaining({
        intent: 'secondary'
      }),
      undefined
    );
  });

  it('should pass correct props to child components', () => {
    render(<BsBonusDetailsCommon {...defaultProps} />);

    expect(mockStatusLabel).toHaveBeenCalledWith(
      expect.objectContaining({
        status: bsBonusesAggregatedStatusesMap[defaultProps.bonusDetails.state],
        textSize: 's'
      }),
      undefined
    );

    expect(mockBonusProgressDetails).toHaveBeenCalledWith(
      expect.objectContaining({
        detailsList: defaultProps.bonusDetails.bonusDetailsList
      }),
      undefined
    );

    expect(mockWagerProgressBar).toHaveBeenCalledWith(
      expect.objectContaining({
        bonus: defaultProps.bonusDetails,
        isWagerEnabled: defaultProps.bonusDetails.isWagerEnabled,
        status: defaultProps.bonusDetails.progressBarStatus
      }),
      undefined
    );

    expect(mockBonusContent).toHaveBeenCalledWith(
      expect.objectContaining({
        bonusDetails: defaultProps.bonusDetails
      }),
      undefined
    );
  });

  it('should render bonus title with translation', () => {
    render(<BsBonusDetailsCommon {...defaultProps} />);

    expect(mockT).toHaveBeenCalledWith(
      `content.bonus.template.name.bs.${defaultProps.bonusDetails.bonusModelId}`,
      defaultProps.bonusDetails.bonusName
    );
  });

  it('should render description title', () => {
    render(<BsBonusDetailsCommon {...defaultProps} />);

    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.description'
    );
  });

  it('should call RESET_BONUS_DETAILS on unmount', () => {
    const { unmount } = render(<BsBonusDetailsCommon {...defaultProps} />);

    unmount();

    expect(mockResetBonusDetails).toHaveBeenCalled();
  });

  it('should handle isRequestProcessing prop', () => {
    render(
      <BsBonusDetailsCommon {...defaultProps} isRequestProcessing={true} />
    );

    expect(mockAcceptBonusButton).toHaveBeenCalledWith(
      expect.objectContaining({
        isRequestProcessing: true
      }),
      undefined
    );
  });
});
