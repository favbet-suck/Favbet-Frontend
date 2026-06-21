import { render } from '@testing-library/react';
import { BsBonusDetailsCommon } from './index';

jest.mock('@alf/uikit', () => ({
  Overlay: ({ children }) => (
    <div data-testid="overlay-component">{children}</div>
  ),
  AText: ({ children }) => <div>{children}</div>,
  Box: ({ children }) => <div>{children}</div>
}));

jest.mock('../StatusLabel', () => {
  return jest.fn(() => <div data-testid="status-label" />);
});

jest.mock('../BonusProgressDetails', () => ({
  BonusProgressDetails: () => <div data-testid="bonus-progress-details" />
}));

jest.mock('../BonusCountdownTimer', () => ({
  BonusCountdownTimer: () => <div data-testid="bonus-countdown-timer" />
}));

jest.mock('../WagerProgressBar', () => ({
  WagerProgressBar: () => <div data-testid="wager-progress-bar" />
}));

jest.mock('@namespace/common', () => ({
  useIsNavMenuVisible: jest.fn().mockReturnValue(false),
  CommonLoader: () => <div data-testid="common-loader" />,
  lazyComponent: () => {}
}));

jest.mock('@namespace/bonuses', () => ({
  fundsAggregatedStatusesMap: {
    new: 'new',
    proposed: 'proposed',
    COMPLETED: 'completed',
    BONUS_OUTPUT_NOT_ACHIEVED: 9
  },
  BonusContent: () => <div data-testid="bonus-content" />,
  bonusesActions: {}
}));

jest.mock('../ActionButton', () => ({
  ActionButton: ({ children, ...props }) => (
    <div data-testid="action-button" {...props}>
      {children}
    </div>
  )
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }) => (
    <div data-testid="personal-office-wrapper">{children}</div>
  )
}));

jest.mock('../../constants', () => ({
  CARD_COLOR_TO_ACTION_BTN_PROPS: {
    blue: {
      actionType: 'color1',
      intent: 'tertiary'
    },
    green: {
      actionType: 'color4',
      intent: 'tertiary'
    },
    orange: {
      actionType: 'color3',
      intent: 'tertiary'
    }
  }
}));

jest.mock('@namespace/i18n', () => {
  const f = {
    getDateTime: jest.fn(() => ({
      toMillis: jest.fn(() => 0)
    })),
    toFormat: jest.fn(),
    getFormats: jest.fn(() => ({
      BETS_HISTORY_DATE: 'dd.MM.yyyy | HH:mm',
      BETS_HISTORY_TIME: ''
    }))
  };

  return {
    useI18n: jest.fn().mockReturnValue({
      f,
      t: jest.fn((value) => value),
      c: { formatCurrency: jest.fn() }
    })
  };
});

const defaultBonusDetails = {
  state: 9,
  expireTime: {
    sec: 1718006560,
    ms: 1718006560000
  },
  isShowButton: false,
  buttonType: 'start',
  isWagerEnabled: false,
  progressBarStatus: 'active',
  countdownTimerTitle: 'Time for activity',
  isCountdownTimerEnabled: true,
  bonusDetailsList: [
    {
      isBonusAmount: true,
      name: 'Bonus:',
      amount: '10.50',
      currency: 'USD',
      value: '10.50 USD'
    },
    {
      name: 'Wager:',
      value: 'x10'
    },
    {
      isBonusAmount: true,
      name: 'Wagering amount:',
      amount: '100.20',
      currency: 'USD',
      value: '100.20 USD'
    },
    {
      name: 'Services:',
      value: 'Casino'
    }
  ]
};

describe('libs/bonuses/common/BsBonusDetailsCommon', () => {
  const mockOnAccept = jest.fn();

  test('render Loader if isFetchingDetails=true', () => {
    const { getByTestId } = render(
      <BsBonusDetailsCommon
        bonusDetails={defaultBonusDetails}
        isFetchingDetails={true}
        onAccept={mockOnAccept}
        isRequestProcessing={false}
        cardColor="blue"
      />
    );

    expect(getByTestId('overlay-component')).toBeInTheDocument();
  });

  test('show BonusCountdownTimer if isCountdownTimerEnabled=true && expireTime != null', () => {
    const { getByTestId } = render(
      <BsBonusDetailsCommon
        bonusDetails={defaultBonusDetails}
        isFetchingDetails={false}
        onAccept={mockOnAccept}
        isRequestProcessing={false}
        cardColor="blue"
      />
    );

    expect(getByTestId('bonus-countdown-timer')).toBeInTheDocument();
  });
});
