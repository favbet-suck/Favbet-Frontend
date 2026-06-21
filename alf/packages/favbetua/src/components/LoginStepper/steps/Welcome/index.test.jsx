import { useEffect } from 'react';
import { render, screen } from '@testing-library/react';
import { StepperProvider, useStepperCtxActions } from '@namespace/common';
import Welcome from '.';

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {},
  logAction: jest.fn(),
  logPostConversionTracking: jest.fn(),
  useLogAmplitude: jest.fn(() => jest.fn())
}));

jest.mock('@namespace/auth', () => ({
  ForgotPassword: () => <div />,
  HaveAnAccount: () => <div />,
  LicenseSection: () => <div />,
  loginDataComponentsMap: {},
  LoginTypeRadio: () => <div />,
  RECAPTCHA_PLACE: { LOGIN: 'login' },
  RECAPTCHA_VERSION: { V2: 'v2' },
  reCaptchaHeaders: jest.fn(() => ({})),
  RememberMe: () => <div />,
  useIdentifierComponent: jest.fn(() => <div />),
  useLoginType: jest.fn(() => ({
    loginType: 'email',
    onLoginTypeChange: jest.fn()
  })),
  useReCaptcha: jest.fn(() => jest.fn())
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({ register: '/register' }),
  useOtherSettings: () => ({
    postConversionType: '',
    reCaptchaConfig: {},
    authConfig: {},
    loginWithPhoneNumber: {}
  })
}));

jest.mock('@namespace/forms', () => ({
  CaptchaField: () => <div />,
  FORM_ERRORS_TYPES: { GLOBAL_ERROR: 'global' },
  FORM_VALIDATION_TYPES: { REQUIRED: 'required' },
  FormBuilder: ({ children }) => <form>{children}</form>,
  GlobalError: () => <div data-testid="GlobalError">GLOBAL ERROR</div>,
  PasswordField: () => <div />,
  setFormErrors: jest.fn(),
  SubmitButton: () => <button />,
  useFormMethods: () => ({
    setError: jest.fn(),
    clearErrors: jest.fn(),
    trigger: jest.fn()
  })
}));

jest.mock('@namespace/forms/src/components/ReCaptchaField', () => ({
  ReCaptchaField: () => <div />
}));

jest.mock('@namespace/helpers', () => {
  const actual = jest.requireActual('@namespace/helpers');

  return {
    ...actual,

    LOCAL_STORAGE_KEYS: {
      ...(actual.LOCAL_STORAGE_KEYS ?? {}),
      REMEMBER_ME: 'remember_me'
    },
    SESSION_STORAGE_KEYS: {
      ...(actual.SESSION_STORAGE_KEYS ?? {}),
      TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW',
      LOGIN_FORM_DATA: 'loginFormData',
      FAST_LOGIN_ERROR: 'fastLoginError'
    },

    getCookie: jest.fn(() => ''),
    getLocalStorageValue: jest.fn(() => false),
    getSessionStorageValue: jest.fn(() => ''),
    removeSessionStorageItem: jest.fn(),
    setLocalStorageValue: jest.fn(),
    setSessionStorageValue: jest.fn()
  };
});

jest.mock('@namespace/router', () => ({
  useSearchParams: () => ({ from: '' })
}));

jest.mock('@namespace/snippets', () => ({
  HTMLSnippet: () => <div />
}));

jest.mock('@namespace/user', () => ({
  parseBTagParam: () => ({}),
  useLogin: () => ({
    login: jest.fn(),
    isLoading: false
  }),
  useLoginSuccessRedirectLink: () => '/success'
}));

jest.mock('../../../Register/constants', () => ({
  REGISTER_COMPONENTS_TYPES: { AUTH_VIA_SOCIAL: 'AUTH_VIA_SOCIAL' }
}));

jest.mock('../../../Register/steps/components/AuthViaSocial', () => ({
  AuthViaSocial: () => <div />
}));

jest.mock(
  '../../../Register/steps/Single/hooks/useGetGoogleAuthComponent',
  () => ({
    useGetGoogleAuthComponent: () => <div />
  })
);

const InitStepperData = ({ children }) => {
  const { SET_FORM_DATA } = useStepperCtxActions();

  useEffect(() => {
    SET_FORM_DATA({
      email: '',
      password: '',
      captcha: ''
    });
  }, [SET_FORM_DATA]);

  return children;
};

const renderWithStepper = (ui) =>
  render(
    <StepperProvider>
      <InitStepperData>{ui}</InitStepperData>
    </StepperProvider>
  );

describe('Welcome', () => {
  it('renders GlobalError', () => {
    renderWithStepper(<Welcome />);

    expect(screen.getByTestId('GlobalError')).toBeInTheDocument();
  });
});
