import { render, screen } from '@testing-library/react';
import { isEmpty } from 'lodash-es';
import { useIsNavMenuVisible } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { normalizedCrmFundsBonusDetails } from '../../mocks';
import { bonusesActions } from '../../store';
import { AcceptBonusButton } from '../AcceptBonusButton';
import { BonusCountdownTimer } from '../BonusCountdownTimer';
import { BonusProgressDetails } from '../BonusProgressDetails';
import StatusLabel from '../StatusLabel';
import { WagerProgressBar } from '../WagerProgressBar';
import { CrmBonusDetails } from './index';

jest.mock('lodash-es', () => ({
  isEmpty: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  AText: jest.fn(({ children, ...props }) => (
    <span
      data-testid={props['data-testid']}
      data-role={props['data-role'] || props['data-role']}
      className={props.className}
      {...props}
    >
      {children}
    </span>
  )),
  Box: jest.fn(({ children, component: Component, ...props }) => {
    if (Component) {
      return <Component {...props}>{children}</Component>;
    }
    return (
      <div className={props.className} {...props}>
        {children}
      </div>
    );
  }),
  Overlay: jest.fn(({ children }) => (
    <div data-testid="overlay">{children}</div>
  ))
}));

jest.mock('@namespace/common', () => ({
  CommonLoader: jest.fn(() => <div data-testid="common-loader" />),
  useIsNavMenuVisible: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('../../store', () => ({
  bonusesActions: {
    RESET_BONUS_DETAILS: jest.fn()
  }
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: jest.fn(({ children, ...props }) => (
    <div data-testid="personal-office-wrapper" {...props}>
      {children}
    </div>
  ))
}));

jest.mock('../AcceptBonusButton', () => ({
  AcceptBonusButton: jest.fn(() => <div data-testid="accept-bonus-button" />)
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

describe('CrmBonusDetails', () => {
  const mockUseI18n = useI18n as jest.Mock;
  const mockUseIsNavMenuVisible = useIsNavMenuVisible as jest.Mock;
  const mockIsEmpty = isEmpty as unknown as jest.Mock;
  const mockAcceptBonusButton = AcceptBonusButton as jest.Mock;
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
    bonus: {
      ...normalizedCrmFundsBonusDetails,
      status: 'potential' as const,
      expireTime: { sec: 1725881213, usec: 9816, ms: 2000000 },
      isShowButton: true,
      isShowWagerButton: true,
      buttonType: 'deposit',
      isCountdownTimerEnabled: true,
      countdownTimerTitle: 'Time to deposit'
    },
    status: 'potential',
    onAccept: mockOnAccept,
    isActivation: false,
    isRequestProcessing: false,
    isFetchingDetails: false
  };

  beforeEach(() => {
    mockT.mockImplementation(
      (key: string, fallback?: string) => fallback || key
    );
    mockUseI18n.mockReturnValue({ t: mockT, f: mockF });
    mockUseIsNavMenuVisible.mockReturnValue(false);
    mockIsEmpty.mockReturnValue(false);
    jest.clearAllMocks();
  });

  it('should render loading overlay when isFetchingDetails is true', () => {
    render(<CrmBonusDetails {...defaultProps} isFetchingDetails={true} />);

    expect(screen.getByTestId('overlay')).toBeInTheDocument();
    expect(screen.getByTestId('common-loader')).toBeInTheDocument();
  });

  it('should render all main components when not fetching', () => {
    render(<CrmBonusDetails {...defaultProps} />);

    expect(screen.getByTestId('status-label')).toBeInTheDocument();
    expect(screen.getByTestId('bonus-progress-details')).toBeInTheDocument();
    expect(screen.getByTestId('wager-progress-bar')).toBeInTheDocument();
  });

  it('should render countdown timer when enabled and expireTime exists', () => {
    render(<CrmBonusDetails {...defaultProps} />);

    expect(screen.getByTestId('bonus-countdown-timer')).toBeInTheDocument();
    expect(mockBonusCountdownTimer).toHaveBeenCalledWith(
      {
        time: 1000000,
        title: 'Time to deposit',
        className: expect.any(String)
      },
      undefined
    );
  });

  it('should not render countdown timer when not enabled', () => {
    const propsWithoutTimer = {
      ...defaultProps,
      bonus: {
        ...defaultProps.bonus,
        isCountdownTimerEnabled: false
      }
    };

    render(<CrmBonusDetails {...propsWithoutTimer} />);

    expect(
      screen.queryByTestId('bonus-countdown-timer')
    ).not.toBeInTheDocument();
  });

  it('should not render countdown timer when expireTime.ms is falsy', () => {
    const propsWithoutExpireTime = {
      ...defaultProps,
      bonus: {
        ...defaultProps.bonus,
        expireTime: { sec: 1725881213, usec: 9816, ms: 0 }
      }
    };

    render(<CrmBonusDetails {...propsWithoutExpireTime} />);

    expect(
      screen.queryByTestId('bonus-countdown-timer')
    ).not.toBeInTheDocument();
  });

  it('should render bonus description when bonusDescription is not empty', () => {
    const propsWithDescription = {
      ...defaultProps,
      bonus: {
        ...defaultProps.bonus,
        bonusDescription: '<p>Test description</p>'
      }
    };

    mockIsEmpty.mockReturnValue(false);

    render(<CrmBonusDetails {...propsWithDescription} />);

    expect(mockT).toHaveBeenCalledWith(
      'web.personaloffice.bonuses.description'
    );
    const descriptionElement = document.querySelector(
      '[data-role="crm-bonus-details-description"]'
    );
    expect(descriptionElement).toBeInTheDocument();
  });

  it('should not render bonus description when bonusDescription is empty', () => {
    mockIsEmpty.mockReturnValue(true);

    render(<CrmBonusDetails {...defaultProps} />);

    const descriptionElement = document.querySelector(
      '[data-role="crm-bonus-details-description"]'
    );
    expect(descriptionElement).not.toBeInTheDocument();
  });

  it('should render accept button when isShowButton is true', () => {
    render(<CrmBonusDetails {...defaultProps} />);

    expect(screen.getByTestId('accept-bonus-button')).toBeInTheDocument();
    expect(mockAcceptBonusButton).toHaveBeenCalledWith(
      {
        fullWidth: true,
        className: expect.any(String),
        status: 'potential',
        onClick: mockOnAccept,
        title: 'web.personaloffice.bonuses.button.deposit',
        isActivation: false,
        isRequestProcessing: false,
        intent: 'secondary'
      },
      undefined
    );
  });

  it('should render accept button with primary intent when isShowWagerButton is false', () => {
    const propsWithoutWagerButton = {
      ...defaultProps,
      bonus: {
        ...defaultProps.bonus,
        isShowWagerButton: false
      }
    };

    render(<CrmBonusDetails {...propsWithoutWagerButton} />);

    expect(mockAcceptBonusButton).toHaveBeenCalledWith(
      {
        fullWidth: true,
        className: expect.any(String),
        status: 'potential',
        onClick: mockOnAccept,
        title: 'web.personaloffice.bonuses.button.deposit',
        isActivation: false,
        isRequestProcessing: false,
        intent: 'primary'
      },
      undefined
    );
  });

  it('should not render accept button when isShowButton is false', () => {
    const propsWithoutButton = {
      ...defaultProps,
      bonus: {
        ...defaultProps.bonus,
        isShowButton: false
      }
    };

    render(<CrmBonusDetails {...propsWithoutButton} />);

    expect(screen.queryByTestId('accept-bonus-button')).not.toBeInTheDocument();
  });

  it('should pass correct props to StatusLabel', () => {
    render(<CrmBonusDetails {...defaultProps} />);

    expect(mockStatusLabel).toHaveBeenCalledWith(
      {
        status: 'potential',
        className: expect.any(String),
        textSize: 's'
      },
      undefined
    );
  });

  it('should pass correct props to BonusProgressDetails', () => {
    render(<CrmBonusDetails {...defaultProps} />);

    expect(mockBonusProgressDetails).toHaveBeenCalledWith(
      {
        detailsList: defaultProps.bonus.bonusDetailsList,
        className: expect.any(String)
      },
      undefined
    );
  });

  it('should pass correct props to WagerProgressBar for non-risk-free bonus', () => {
    render(<CrmBonusDetails {...defaultProps} />);

    expect(mockWagerProgressBar).toHaveBeenCalledWith(
      {
        bonus: defaultProps.bonus,
        status: '',
        isWagerEnabled: false
      },
      undefined
    );
  });

  it('should pass empty props to WagerProgressBar for risk-free bonus', () => {
    const riskFreeProps = {
      ...defaultProps,
      bonus: {
        ...defaultProps.bonus,
        typeCheckingBonusType: 'crm_risk_free' as const,
        isActive: false
      }
    };

    render(<CrmBonusDetails {...riskFreeProps} />);

    expect(mockWagerProgressBar).toHaveBeenCalledWith(
      {
        bonus: riskFreeProps.bonus,
        status: undefined,
        isWagerEnabled: undefined
      },
      undefined
    );
  });

  it('should render bonus title with translation', () => {
    render(<CrmBonusDetails {...defaultProps} />);

    expect(mockT).toHaveBeenCalledWith(
      `content.bonus.template.name.${defaultProps.bonus.bonusModelId}`,
      defaultProps.bonus.bonusName
    );
  });

  it('should apply nav menu styles when nav menu is visible', () => {
    mockUseIsNavMenuVisible.mockReturnValue(true);

    render(<CrmBonusDetails {...defaultProps} />);

    expect(mockUseIsNavMenuVisible).toHaveBeenCalled();
  });

  it('should call RESET_BONUS_DETAILS on unmount', () => {
    const { unmount } = render(<CrmBonusDetails {...defaultProps} />);

    unmount();

    expect(mockResetBonusDetails).toHaveBeenCalled();
  });

  it('should handle isActivation prop correctly', () => {
    render(<CrmBonusDetails {...defaultProps} isActivation={true} />);

    expect(mockAcceptBonusButton).toHaveBeenCalledWith(
      {
        fullWidth: true,
        className: expect.any(String),
        status: 'potential',
        onClick: mockOnAccept,
        title: 'web.personaloffice.bonuses.button.deposit',
        isActivation: true,
        isRequestProcessing: false,
        intent: 'secondary'
      },
      undefined
    );
  });

  it('should handle isRequestProcessing prop correctly', () => {
    render(<CrmBonusDetails {...defaultProps} isRequestProcessing={true} />);

    expect(mockAcceptBonusButton).toHaveBeenCalledWith(
      {
        fullWidth: true,
        className: expect.any(String),
        status: 'potential',
        onClick: mockOnAccept,
        title: 'web.personaloffice.bonuses.button.deposit',
        isActivation: false,
        isRequestProcessing: true,
        intent: 'secondary'
      },
      undefined
    );
  });
});
