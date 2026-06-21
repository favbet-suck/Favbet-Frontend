import { useContext } from 'react';
import { render } from '@testing-library/react';
import ChangePassword from './ChangePassword';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@alf/validators', () => ({
  compareValidator: jest.fn(() => ({ validate: jest.fn() }))
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }) => <div>{children}</div>,
  Overlay: ({ children }) => <div>{children}</div>
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({ login: '/login' })
}));

jest.mock('@namespace/user', () => ({
  UserContext: 'UserContext'
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn(),
  CommonLoader: () => <div data-testid="common-loader" />
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }) => <div>{children}</div>,
  useChangePassword: () => ({ savePassword: jest.fn() })
}));

jest.mock('../../../constants/forms', () => ({
  passwordRulesList: []
}));

let mockFormBuilder;

jest.mock('@namespace/forms', () => {
  mockFormBuilder = jest
    .fn()
    .mockImplementation((props) => <div {...props}>FormBuilder</div>);

  return {
    FORM_COMPONENTS_TYPES: {
      INPUT_FIELD: 'INPUT_FIELD',
      PASSWORD_FIELD: 'PASSWORD_FIELD',
      REPEAT_PASSWORD: 'REPEAT_PASSWORD',
      SUBMIT_BUTTON: 'SUBMIT_BUTTON'
    },
    FORM_VALIDATION_TYPES: {
      REQUIRED: 'REQUIRED',
      PASSWORD_ASYNC: 'PASSWORD_ASYNC'
    },
    useFormMethods: jest.fn(() => ({
      watch: jest.fn(),
      formState: {}
    })),
    FormBuilder: mockFormBuilder
  };
});

describe('ChangePassword', () => {
  useContext.mockImplementation((context) => {
    if (context === 'UserContext') {
      return [{ email: 'test@mail.test' }];
    }
    return [];
  });
  it('component newPassword has rules.validate function (newPasswordValidator)', () => {
    render(<ChangePassword />);

    const props = mockFormBuilder.mock.calls[0][0];
    const { components } = props;
    const newPasswordComponent = components.find(
      (component) => component.name === 'newPassword'
    );

    expect(newPasswordComponent.rules).toBeTruthy();
    expect(typeof newPasswordComponent.rules.validate).toBe('function');
  });
});
