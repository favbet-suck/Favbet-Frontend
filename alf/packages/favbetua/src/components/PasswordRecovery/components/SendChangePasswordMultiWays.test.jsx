import { render, screen } from '@testing-library/react';
import { useSearchParams } from '@namespace/router';
import {
  normalizeTabIndex,
  SendChangePasswordMultiWays
} from './SendChangePasswordMultiWays';

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(() => ({ push: jest.fn() })),
  useSearchParams: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  AlertNotification: ({ message }) => <div data-testid="alert">{message}</div>,
  Tabs: ({ list, activeTabIndex }) => {
    const Item = list?.[activeTabIndex];
    return <div data-testid="tabs">{Item?.component}</div>;
  }
}));

jest.mock('@namespace/auth', () => ({
  SendCodeToEmail: () => <div data-testid="email-step" />
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({ forgotPassword: '/forgot-password' })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key) => key
  })
}));

jest.mock('./RecoveryByPhone/Step1', () => ({
  Step1: () => <div data-testid="phone-step" />
}));

jest.mock('./reducer', () => ({
  ACTIONS: {
    APPLY_TAB_AND_PREFILLS: 'APPLY_TAB_AND_PREFILLS',
    CLEAR_PREFILL_VALUE: 'CLEAR_PREFILL_VALUE',
    HIDE_NOTIFICATION: 'HIDE_NOTIFICATION'
  },
  reducer: (state) => state
}));

describe('SendChangePasswordMultiWays', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders Email step when ?tab=0 (email tab)', () => {
    useSearchParams.mockReturnValue({ tab: '0', value: 'user@example.com' });

    render(<SendChangePasswordMultiWays onTabChange={jest.fn()} />);

    expect(screen.queryByTestId('phone-step')).not.toBeInTheDocument();
    expect(screen.getByTestId('email-step')).toBeInTheDocument();
  });

  it('renders Phone step when ?tab=1 (phone tab)', () => {
    useSearchParams.mockReturnValue({ tab: '1', value: '380991112233' });

    render(<SendChangePasswordMultiWays onTabChange={jest.fn()} />);

    expect(screen.queryByTestId('email-step')).not.toBeInTheDocument();
    expect(screen.getByTestId('phone-step')).toBeInTheDocument();
  });
});

describe('normalizeTabIndex', () => {
  test('return default (1) for NaN', () => {
    expect(normalizeTabIndex('abc')).toBe(1);
  });

  test('return default (1) for value 2', () => {
    expect(normalizeTabIndex(2)).toBe(1);
  });

  test('return 0 for value 0', () => {
    expect(normalizeTabIndex(0)).toBe(0);
  });
});
