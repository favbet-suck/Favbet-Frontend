import { render } from '@testing-library/react';
import { useStatuses } from '@namespace/account';
import {
  notificationsActions,
  useNotifications
} from '@namespace/notifications';
import ProfileData from '.';

const { removeNotification } = notificationsActions;

jest.mock('@alf/uikit', () => ({
  Box: ({ children }) => <div>{children}</div>,
  Overlay: ({ children }) => <div>{children}</div>
}));

jest.mock('@namespace/common', () => ({
  CommonLoader: () => <div />
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('@namespace/notifications', () => ({
  NOTIFICATION_TYPES: {
    DOCUMENTS_UPLOADED: 'DOCUMENTS_UPLOADED'
  },
  notificationsActions: {
    removeNotification: jest.fn()
  },
  useNotifications: jest.fn()
}));

jest.mock('@namespace/forms', () => ({
  FORM_VALIDATION_TYPES: {},
  FORM_COMPONENTS_TYPES: {},
  useFormMethods: jest.fn(() => ({
    setError: jest.fn(),
    watch: jest.fn(),
    defaultValues: {}
  })),
  FormBuilder: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/account', () => ({
  useStatuses: jest.fn(),
  PhoneAndEmailVerification: ({ ...props }) => <div {...props} />,
  PersonalOfficeUserName: () => <div>PersonalOfficeUserName</div>
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn().mockReturnValue({
    pathname: ''
  }),
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn()
  })
}));

jest.mock('./Verification', () => ({
  Verification: () => <div />
}));

jest.mock('./components/FormHeader', () => ({
  FormHeader: () => <div />
}));

describe('ProfileData', () => {
  beforeEach(() => {
    useNotifications.mockImplementation(() => ({
      successNotification: jest.fn(),
      errorNotification: jest.fn()
    }));
  });

  it('calls removeNotification when documentStatusFormatStatus changes', () => {
    const initialStatus = 'PENDING';
    const updatedStatus = 'VERIFIED';

    let status = initialStatus;
    useStatuses.mockImplementation(() => ({
      documentStatusFormatStatus: status
    }));

    const { rerender } = render(<ProfileData />);

    status = updatedStatus;
    rerender(<ProfileData />);

    expect(removeNotification).toHaveBeenCalled();
  });

  it('does not call removeNotification when documentStatusFormatStatus does not change', () => {
    const status = 'PENDING';

    useStatuses.mockImplementation(() => ({
      documentStatusFormatStatus: status
    }));

    render(<ProfileData />);

    expect(removeNotification).not.toHaveBeenCalled();
  });
});
