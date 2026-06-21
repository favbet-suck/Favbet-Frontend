import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { MainContent } from './components/MainContent';
import GamingActivity from './GamingActivity';

const { FETCH_USER_DATA } = jest.mocked(userActions);

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  )
}));

jest.mock('@namespace/cms', () => ({
  useConfig: jest.fn(() => ({
    config: {
      showCustomFormInfo: false
    }
  }))
}));

jest.mock('./components/MainContent', () => ({
  MainContent: jest.fn(() => <div data-testid="MainContent" />)
}));

jest.mock('./components/ConfirmationDialog', () => () => (
  <div data-testid="saving-confirmation" />
));

jest.mock('@namespace/payments-sw', () => ({
  useGetPaymentConfigSWRequest: jest.fn()
}));

jest.mock('../../hooks/useGetLimits', () =>
  jest.fn().mockReturnValue({
    fetchLimits: jest.fn()
  })
);

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {},
  logAction: jest.fn(),
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn())
}));

describe('GamingActivity', () => {
  beforeEach(() => {
    useUserStore.setState({
      defaultCurrency: 'UAH',
      mgaCurrency: 'UAH',
      limits: {}
    });
    FETCH_USER_DATA.mockReset();
  });

  it('the changeAllowedFrom should be null if gameActivity and maxDeposit are not defined', () => {
    render(<GamingActivity id="gaming-activity" />);

    expect(MainContent).toHaveBeenCalledWith(
      expect.objectContaining({
        changeAllowedFrom: null
      }),
      undefined
    );
  });

  it('the changeAllowedFrom should be null if gameActivity is not defined and maxDeposit is defined', () => {
    useUserStore.setState({
      defaultCurrency: 'UAH',
      mgaCurrency: 'UAH',
      limits: {
        maxDeposit: [
          {
            activeSince: 1724238784,
            activeTill: null,
            advertising: null,
            amount: 100000,
            availableAmount: 100000,
            changeAllowedFrom: 1725138000,
            createDt: 1724238784,
            deleteDt: null,
            id: 1307602,
            period: 86400,
            reason: null,
            staffId: null,
            staffPartnerId: null,
            state: null,
            type: 'max_deposit',
            updateDt: null,
            userId: 102723987
          }
        ]
      }
    });

    render(<GamingActivity id="gaming-activity" />);

    expect(MainContent).toHaveBeenCalledWith(
      expect.objectContaining({
        changeAllowedFrom: null
      }),
      undefined
    );
  });

  it('the changeAllowedFrom should be null if maxDeposit is not defined and gameActivity is defined', () => {
    useUserStore.setState({
      defaultCurrency: 'UAH',
      mgaCurrency: 'UAH',
      limits: {
        gameActivity: [
          {
            activeSince: 1724238784,
            activeTill: null,
            advertising: null,
            amount: 43200,
            availableAmount: 43200,
            changeAllowedFrom: 1725138000,
            createDt: 1724238784,
            deleteDt: null,
            id: 1307603,
            period: 86400,
            reason: null,
            staffId: null,
            staffPartnerId: null,
            state: null,
            type: 'game_activity',
            updateDt: null,
            userId: 102723987
          }
        ]
      }
    });

    render(<GamingActivity id="gaming-activity" />);

    expect(MainContent).toHaveBeenCalledWith(
      expect.objectContaining({
        changeAllowedFrom: null
      }),
      undefined
    );
  });

  it('the changeAllowedFrom should be taken from gameActivityLimit.changeAllowedFrom if gameActivity and maxDeposit are defined', () => {
    useUserStore.setState({
      defaultCurrency: 'UAH',
      mgaCurrency: 'UAH',
      limits: {
        gameActivity: [
          {
            activeSince: 1724238784,
            activeTill: null,
            advertising: null,
            amount: 43200,
            availableAmount: 43200,
            changeAllowedFrom: 1725138000,
            createDt: 1724238784,
            deleteDt: null,
            id: 1307603,
            period: 86400,
            reason: null,
            staffId: null,
            staffPartnerId: null,
            state: null,
            type: 'game_activity',
            updateDt: null,
            userId: 102723987
          }
        ],
        maxDeposit: [
          {
            activeSince: 1724238784,
            activeTill: null,
            advertising: null,
            amount: 100000,
            availableAmount: 100000,
            changeAllowedFrom: 1725138000,
            createDt: 1724238784,
            deleteDt: null,
            id: 1307602,
            period: 86400,
            reason: null,
            staffId: null,
            staffPartnerId: null,
            state: null,
            type: 'max_deposit',
            updateDt: null,
            userId: 102723987
          }
        ]
      }
    });

    render(<GamingActivity id="gaming-activity" />);

    expect(MainContent).toHaveBeenCalledWith(
      expect.objectContaining({
        changeAllowedFrom: 1725138000
      }),
      undefined
    );
  });
});
