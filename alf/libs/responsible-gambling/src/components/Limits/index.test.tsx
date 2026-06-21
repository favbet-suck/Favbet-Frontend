import type { ComponentType, ReactNode } from 'react';
import { useState } from 'react';
import { render } from '@testing-library/react';
import { responsibleGamblingActions } from '../../store/actions';
import { MainPage } from './components/MainPage';
import { limitsDefaultValues } from './constants';
import LimitWrapper from './Limit';

const limitType = 'lossLimit';
const limitsPage = '/personal-office/responsible-gambling/limits';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn(),
  useContext: jest.fn()
}));

jest.mock('./components/ConfirmationDialog', () => ({
  ConfirmationDialog: () => <div data-testid="saving-confirmation" />
}));
jest.mock('./components/TurnOffConfirmDialog', () => ({
  TurnOffConfirmDialog: () => <div data-testid="turn-off-confirmation" />
}));
jest.mock('./components/ConfirmationDates', () => ({
  ConfirmationDates: () => <div />
}));
jest.mock('./components/MainPage', () => ({
  MainPage: jest.fn().mockImplementation(() => <div data-testid="main-page" />)
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }: { children: ReactNode }) => children
}));

jest.mock('@namespace/user/src/store', () => ({
  useUserStore: jest.fn().mockReturnValue({
    defaultCurrency: 'USD',
    mgaCurrency: ''
  })
}));

jest.mock('@namespace/cms', () => ({
  useConfig: jest.fn(() => ({
    config: {
      type: limitType
    }
  })),
  useGeneralRoutes: jest.fn(() => ({
    limits: limitsPage
  }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn(),
    f: {
      getFormats: jest.fn().mockReturnValue({
        DATE_WITH_TIME: ''
      }),
      getDateTime: jest.fn((value) => ({
        toFormat: () => value
      }))
    }
  })
}));

jest.mock('./hooks/useFormattedLimits', () =>
  jest.fn().mockReturnValue([{}, null])
);

jest.mock('../../store/store', () => ({
  useResponsibleGamblingStore: jest.fn().mockReturnValue({
    current: null,
    future: null,
    isFormEnabled: true,
    isLoaded: true
  })
}));

jest.mock('../../store/actions', () => ({
  responsibleGamblingActions: {
    SET_IS_FORM_ENABLED: jest.fn(),
    CLEAR_LIMIT_STATE: jest.fn(),
    SET_FUTURE_LIMIT_AMOUNT: jest.fn(),
    SET_FUTURE_LIMIT_PERIOD: jest.fn(),
    SET_IS_SHOW_FUTURE: jest.fn(),
    INIT_LIMITS_FETCH: jest.fn(),
    CANCEL_LIMIT: jest.fn(),
    SET_LIMIT: jest.fn()
  }
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    RESPONSIBLE_GAMBLING_OPEN: 'responsible_gambling_open',
    RESPONSIBLE_GAMBLING_SUBMIT: 'responsible_gambling_submit'
  },
  logAction: jest.fn(),
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn())
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn().mockReturnValue({
    successNotification: jest.fn(),
    errorNotification: jest.fn()
  })
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: jest.fn().mockReturnValue({}),
  getThemesComponent: (DefaultComponent: ComponentType) => DefaultComponent
}));

jest.mock('@alf/uikit', () => ({
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'alert-notification'
  },
  AText: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Button: ({ children }: { children: ReactNode }) => (
    <button>{children}</button>
  ),
  InfoMessage: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  ToggleCheckbox: (props: Record<string, unknown>) => (
    <input type="checkbox" {...props} />
  )
}));

jest.mock('@namespace/user', () => ({}));

describe('libs/responsible-gambling/Limits', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render "MainPage"', async () => {
    (useState as jest.Mock).mockImplementation(() => [false, jest.fn()]);

    const { getByTestId } = render(<LimitWrapper id="test-limit" />);
    const result = getByTestId('main-page');

    expect(result).toBeTruthy();
  });

  it('should render "TurnOffConfirmationDialog"', async () => {
    (useState as jest.Mock)
      .mockImplementationOnce(() => [false, jest.fn()])
      .mockImplementationOnce(() => [true, jest.fn()])
      .mockImplementationOnce(() => [{}, jest.fn()])
      .mockImplementationOnce(() => [false, jest.fn()]);

    const { getByTestId } = render(<LimitWrapper id="test-limit" />);
    const result = getByTestId('turn-off-confirmation');

    expect(result).toBeTruthy();
  });

  it('should render "ConfirmationDialog"', async () => {
    (useState as jest.Mock)
      .mockImplementationOnce(() => [true, jest.fn()])
      .mockImplementationOnce(() => [false, jest.fn()])
      .mockImplementationOnce(() => [{}, jest.fn()])
      .mockImplementationOnce(() => [false, jest.fn()]);

    const { getByTestId } = render(<LimitWrapper id="test-limit" />);
    const result = getByTestId('saving-confirmation');

    expect(result).toBeTruthy();
  });

  it('should pass the correct futureLimitDefaultValues to MainPage', async () => {
    (useState as jest.Mock).mockImplementation(() => [false, jest.fn()]);

    render(<LimitWrapper id="test-limit" />);

    expect(MainPage).toHaveBeenCalledWith(
      expect.objectContaining({
        futureLimitDefaultValues: limitsDefaultValues
      }),
      undefined
    );
  });

  it('should not clean up state when unmounting from limits page', () => {
    (useState as jest.Mock).mockImplementation(() => [false, jest.fn()]);

    const originalLocation = window.location;
    (window.location as Location).href = `https://example.com/${limitsPage}`;

    const { unmount } = render(<LimitWrapper id="test-limit" />);
    unmount();

    expect(responsibleGamblingActions.CLEAR_LIMIT_STATE).not.toHaveBeenCalled();

    (window.location as Location).href = originalLocation.href;
  });

  it('should clean up state when unmounting from non-limits page', () => {
    (useState as jest.Mock).mockImplementation(() => [false, jest.fn()]);

    window.history.pushState({}, '', '/other-page');

    const { unmount } = render(<LimitWrapper id="test-limit" />);
    unmount();

    expect(responsibleGamblingActions.SET_IS_FORM_ENABLED).toHaveBeenCalled();
  });
});
