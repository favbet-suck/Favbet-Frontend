import { useEffect } from 'react';
import { render } from '@testing-library/react';
import Welcome from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({ register: '/register' }),
  useOtherSettings: jest.fn().mockReturnValue({
    postConversionType: 'postConversionType',
    reCaptchaConfig: {},
    authConfig: {},
    loginWithPhoneNumber: null,
    isShowGambleawereOnLoginPage: false
  })
}));

jest.mock('@namespace/common', () => {
  const actual = jest.requireActual('@namespace/common');

  return {
    ...actual,
    useReferenceStore: jest.fn(),
    usePhoneCode: jest.fn(),
    useReferenceState: jest.fn(),
    lazyComponent: jest.fn()
  };
});

let mockUseLogin;
jest.mock('@namespace/user', () => {
  mockUseLogin = jest.fn().mockReturnValue({
    login: jest.fn(),
    isLoading: false
  });

  return {
    useLogin: mockUseLogin,
    useLoginSuccessRedirectLink: jest.fn()
  };
});

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn(() => ({ from: '/login' })),
  useAddSearchParams: jest.fn()
}));

jest.mock('@namespace/forms', () => ({
  FORM_COMPONENTS_TYPES: {},
  FORM_ERRORS_TYPES: {},
  FORM_VALIDATION_TYPES: {},
  setFormErrors: jest.fn(),
  useFormMethods: jest.fn(() => ({
    setError: jest.fn(),
    clearErrors: jest.fn(),
    watch: jest.fn()
  })),
  FormBuilder: ({ children, ...props }) => <div {...props}>{children}</div>
}));

describe('Welcome', () => {
  const common = require('@namespace/common');

  const StepperTestHarness = ({ children }) => {
    const { StepperProvider, useStepperCtxActions } = common;
    const ActionsInit = () => {
      const { SET_FORM_DATA } = useStepperCtxActions();

      useEffect(() => {
        SET_FORM_DATA({
          email: 'test@test.com',
          password: 'test-password',
          captcha: 'test-captcha'
        });
      }, [SET_FORM_DATA]);

      return children;
    };

    return (
      <StepperProvider>
        <ActionsInit />
      </StepperProvider>
    );
  };

  beforeEach(() => {
    common.useReferenceStore.mockImplementation((key) => {
      if (key === 'phoneCodes') {
        return [];
      }
      return [];
    });

    common.usePhoneCode.mockReturnValue('+380');
    common.useReferenceState.mockImplementation(() => {});
    mockUseLogin.mockClear();
  });

  it('should call useLogin with correct arguments', () => {
    render(
      <StepperTestHarness>
        <Welcome />
      </StepperTestHarness>
    );

    expect(mockUseLogin).toHaveBeenCalledWith({
      loadCaptchaToken: expect.any(Function),
      onError: expect.any(Function),
      onSuccess: expect.any(Function)
    });
  });
});
