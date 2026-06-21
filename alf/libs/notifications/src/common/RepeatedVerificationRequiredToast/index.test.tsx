import type { JSX, ReactElement } from 'react';
import { render } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import type { UserState } from '@namespace/user/src/store/types';
import RepeatedVerificationRequiredToast from './index';

let mockGetDateTime: jest.Mock;
let mockToFormat: jest.Mock;

jest.mock('@alf/uikit', () => ({
  ...jest.requireActual('@alf/uikit'),
  Button: ({ to }: { to: string }) => <div data-testid={to} />
}));

jest.mock('@namespace/common', () => ({
  useIsNavMenuVisible: jest.fn().mockReturnValue(false)
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext',
  useGeneralRoutes: () => ({
    profilePage: '/profile',
    verificationDocuments: '/verificationDocuments'
  }),
  useNotificationsSettings: jest.fn(() => ({}))
}));

jest.mock('@namespace/i18n', () => {
  mockToFormat = jest.fn();
  mockGetDateTime = jest.fn().mockReturnValue({ toFormat: mockToFormat });

  return {
    useI18n: jest.fn().mockReturnValue({
      f: {
        getDateTime: mockGetDateTime,
        getFormats: jest.fn().mockReturnValue({ dd_MM_yyyy: 'dd.MM.yyyy' })
      },
      t: jest.fn((value) => value)
    }),
    LocalizedLink: ({ children }: { children: JSX.Element }) => children
  };
});

jest.mock(
  '../VerificationStatusNotification',
  () =>
    ({ children, ...props }: { children: ReactElement }) => (
      <div {...props}>{children}</div>
    )
);

describe('RepeatedVerificationRequiredToast', () => {
  const reverificationDueDate = 1727647199;

  beforeEach(() => {
    useUserStore.setState({
      userOptions: { reverificationDueDate }
    } as UserState);
  });

  it('should call getDateTime with correct params', () => {
    const onClose = jest.fn();
    const expected = {
      date: reverificationDueDate
    };

    render(<RepeatedVerificationRequiredToast onClose={onClose} />);

    expect(mockGetDateTime).toHaveBeenCalledWith(expected);
  });

  it('should call toFormat with correct date format', () => {
    const onClose = jest.fn();
    const expected = 'dd.MM.yyyy';

    render(<RepeatedVerificationRequiredToast onClose={onClose} />);

    expect(mockToFormat).toHaveBeenCalledWith(expected);
  });
});
