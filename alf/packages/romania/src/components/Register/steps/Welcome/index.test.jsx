import { useEffect } from 'react';
import { render } from '@testing-library/react';
import {
  StepperProvider,
  useStepperCtxActions,
  useStepperCtxStore
} from '@namespace/common';
import Welcome from '.';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({ login: '/login' })
}));

let mockFormBuilder;

jest.mock('@namespace/forms', () => {
  mockFormBuilder = jest
    .fn()
    .mockImplementation((props) => <div {...props}>FormBuilder</div>);

  return {
    FormBuilder: mockFormBuilder,
    FORM_COMPONENTS_TYPES: {
      EMAIL_INPUT_FIELD: 'EMAIL_INPUT_FIELD',
      PASSWORD_FIELD: 'PASSWORD_FIELD',
      SUBMIT_BUTTON: 'SUBMIT_BUTTON'
    },
    FORM_VALIDATION_TYPES: {
      REQUIRED: 'REQUIRED',
      EMAIL_ASYNC: 'EMAIL_ASYNC'
    }
  };
});

jest.mock('@namespace/auth', () => ({
  LicenseSection: () => <div />
}));

jest.mock('@namespace/auth/src/common/HaveAnAccount', () => () => <div />);

const InitStepperData = ({ children }) => {
  const { SET_FORM_DATA } = useStepperCtxActions();
  const formData = useStepperCtxStore('formData');

  useEffect(() => {
    SET_FORM_DATA({
      email: 'test@test.com',
      password: 'test-password'
    });
  }, [SET_FORM_DATA]);

  if (formData == null) {
    return null;
  }

  return children;
};

const renderWithStepper = (ui) =>
  render(
    <StepperProvider>
      <InitStepperData>{ui}</InitStepperData>
    </StepperProvider>
  );

describe('Welcome', () => {
  it('should render with props dataRole: "email"', () => {
    renderWithStepper(<Welcome />);

    const props = mockFormBuilder.mock.calls[0][0];
    const { components } = props;
    const emailInput = components.find(
      (component) => component.name === 'email'
    );

    expect(emailInput).toEqual({
      name: 'email',
      type: 'EMAIL_INPUT_FIELD',
      'data-role': 'email',
      label: 'register.steps.welcome.email',
      placeholder: 'register.steps.welcome.emailPlaceholder',
      validationTypes: ['REQUIRED', 'EMAIL_ASYNC'],
      size: 'm',
      isClearErrorsOnChange: true,
      classNames: { wrapperClassName: 'emailField' }
    });
  });

  it('should render with props dataRole: "password"', () => {
    renderWithStepper(<Welcome />);

    const props = mockFormBuilder.mock.calls[0][0];
    const { components } = props;
    const passwordInput = components.find(
      (component) => component.name === 'new-password'
    );

    expect(passwordInput).toEqual({
      name: 'new-password',
      type: 'PASSWORD_FIELD',
      'data-role': 'password',
      label: 'register.steps.welcome.password',
      placeholder: 'register.steps.welcome.passwordPlaceholder',
      validationTypes: ['REQUIRED'],
      size: 'm',
      isOnChangeValidation: true,
      classNames: { rulesListWrapper: 'rulesList' },
      withStandardRules: true
    });
  });
});
