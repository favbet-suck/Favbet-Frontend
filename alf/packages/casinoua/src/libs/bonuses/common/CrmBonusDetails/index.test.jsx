import { render } from '@testing-library/react';
import CrmBonusDetails from './index';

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

jest.mock('../ActionButton', () => ({
  ActionButton: ({ children, ...props }) => (
    <div data-testid="action-button" {...props}>
      {children}
    </div>
  )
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
    }),
    i18nActions: {
      SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
    }
  };
});

jest.mock('@namespace/games', () => ({
  bonusesActions: {
    FETCH_WAGER_BONUSES: jest.fn()
  }
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

const bonus = {
  bonusDescription:
    '<p>This is the test descitption, so you can see this description.</p>',
  bonusDetailsList: [
    {
      name: 'Game:',
      value: 'More Apple Magic'
    },
    {
      name: 'Free spins:',
      value: '10 bonuses.details.freeSpins'
    },
    {
      key: 'DATE',
      name: 'Expiry date:',
      value: '14.03.2025 | 09:41'
    }
  ],
  isShowButton: true,
  progressBarStatus: 'status',
  countdownTimerTitle: 'Time to deposit',
  isCountdownTimerEnabled: true,
  expireTime: {
    sec: 1741938119,
    usec: 17641,
    ms: 1741938119000
  },
  buttonType: 'deposit',
  isWagerEnabled: false
};

const status = 'new';
const onAccept = () => {};
const isActivation = false;
const isRequestProcessing = false;
const cardColor = 'blue';

describe('libs/bonuses/common/CrmBonusDetails', () => {
  test('render Loader if isFetchingDetails=true', () => {
    const { getByTestId } = render(
      <CrmBonusDetails
        bonus={bonus}
        status={status}
        onAccept={onAccept}
        isActivation={isActivation}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={true}
        cardColor={cardColor}
      />
    );

    expect(getByTestId('overlay-component')).toBeInTheDocument();
  });

  test('show BonusCountdownTimer if isCountdownTimerEnabled=true && expireTime != null', () => {
    const { getByTestId } = render(
      <CrmBonusDetails
        bonus={bonus}
        status={status}
        onAccept={onAccept}
        isActivation={isActivation}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={false}
        cardColor={cardColor}
      />
    );

    expect(getByTestId('bonus-countdown-timer')).toBeInTheDocument();
  });

  test('show description if bonusDescription is not empty && isFetchingDetails !=true', () => {
    const { getByText, getByTestId } = render(
      <CrmBonusDetails
        bonus={bonus}
        status={status}
        onAccept={onAccept}
        isActivation={isActivation}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={false}
        cardColor={cardColor}
      />
    );

    expect(
      getByText('web.personaloffice.bonuses.description')
    ).toBeInTheDocument();

    const divElement = getByTestId('CrmBonusDetails-content');
    expect(divElement.innerHTML).toBe(bonus.bonusDescription);
  });

  test('dont show description if bonusDescription is empty', () => {
    const { queryByText, queryByTestId } = render(
      <CrmBonusDetails
        bonus={{ ...bonus, bonusDescription: '' }}
        status={status}
        onAccept={onAccept}
        isActivation={isActivation}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={false}
        cardColor={cardColor}
      />
    );

    expect(
      queryByText('web.personaloffice.bonuses.description')
    ).not.toBeInTheDocument();

    expect(queryByTestId('CrmBonusDetails-content')).not.toBeInTheDocument();
  });

  test('dont show ActionButton if isShowButton === false', () => {
    const { queryByTestId } = render(
      <CrmBonusDetails
        bonus={{ ...bonus, isShowButton: false }}
        status={status}
        onAccept={onAccept}
        isActivation={isActivation}
        isRequestProcessing={isRequestProcessing}
        isFetchingDetails={false}
        cardColor={cardColor}
      />
    );

    expect(queryByTestId('action-button')).not.toBeInTheDocument();
  });
});
