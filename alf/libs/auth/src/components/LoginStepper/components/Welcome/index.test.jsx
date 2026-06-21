import { render } from '@testing-library/react';
import Welcome from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({ register: '/register' }),
  useOtherSettings: jest.fn().mockReturnValue({
    postConversionType: 'postConversionType',
    reCaptchaConfig: {}
  })
}));

jest.mock('@namespace/common', () => ({
  Stepper: () => '',
  lazyComponent: jest.fn(),
  useReferenceStore: jest.fn().mockImplementation((keys) => {
    const data = {
      phoneCodes: [],
      registrationCountries: [],
      secretQuestions: []
    };

    if (Array.isArray(keys)) {
      return keys.reduce((acc, key) => {
        acc[key] = data[key];
        return acc;
      }, {});
    }

    return data[keys] ?? {};
  }),
  usePhoneCode: jest.fn(),
  loadable: jest.fn(),
  useStepperCtxStore: jest.fn(() => ({
    formData: {
      email: 'test@test.com',
      password: 'test-password',
      captcha: 'test-captcha'
    }
  }))
}));

jest.mock('@namespace/user', () => ({}));

let mockUseLogin;
jest.mock('@namespace/user', () => {
  mockUseLogin = jest.fn().mockReturnValue({
    login: jest.fn(),
    isLoading: false
  });
  return {
    parseBTagParam: jest.fn().mockReturnValue({}),
    useLogin: mockUseLogin,
    useLoginSuccessRedirectLink: jest.fn()
  };
});

jest.mock('@namespace/analytics', () => ({
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn()),
  LOG_ACTIONS: {}
}));

jest.mock('../../../../hooks/useIdentifierComponent', () => ({
  useIdentifierComponentLegacy: jest.fn(() => ({}))
}));

jest.mock('../../../../hooks/useLoginType', () => ({
  useLoginType: jest.fn().mockImplementation(() => ({
    loginType: 'email',
    onLoginTypeChange: jest.fn()
  }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockImplementation((context) => {
    switch (context) {
      case 'ReferenceContext':
        return {
          phoneCodes: []
        };
      default:
        return undefined;
    }
  })
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn(() => ({ from: '/login' }))
}));

jest.mock('@namespace/forms', () => ({
  FORM_COMPONENTS_TYPES: {},
  FORM_ERRORS_TYPES: {},
  FORM_VALIDATION_TYPES: {},
  setFormErrors: jest.fn(),
  useFormMethods: jest.fn(() => ({
    setError: jest.fn()
  })),
  FormBuilder: ({ children, ...props }) => <div {...props}>{children}</div>
}));

describe('Welcome', () => {
  it('should call useLogin with correct arguments', () => {
    render(<Welcome />);
    const expected = {
      loadCaptchaToken: expect.any(Function),
      onError: expect.any(Function),
      onSuccess: expect.any(Function)
    };

    expect(mockUseLogin).toHaveBeenCalledWith(expected);
  });
});
