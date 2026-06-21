import { useContext } from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react';
import { shortRegisterRestData } from '@namespace/auth/src/components/Register/constants';
import { RegisterForm } from '.';

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ onSubmit }) => {
    const mockedData = {
      email: 'user@example.com',
      phone: '+380501112233',
      confirmRulesAgreements: true,
      confirmProcessingPersonalData: true
    };
    return (
      <div>
        <button
          data-testid="submit-button"
          onClick={() => onSubmit(mockedData)}
        >
          Submit
        </button>
      </div>
    );
  },
  CheckboxField: () => null,
  EmailInputField: () => null,
  NeedHelp: () => null,
  PasswordField: () => null,
  RegPhoneField: () => null,
  SubmitButton: () => null,
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {},
  useFormMethods: jest.fn(() => ({
    watch: jest.fn(),
    setValue: jest.fn(),
    clearErrors: jest.fn(),
    getValues: jest.fn(),
    formState: {
      errors: {}
    }
  })),
  setFormErrors: jest.fn(),
  useStrictPhoneCodeChange: jest.fn(() => ({}))
}));

jest.mock(
  '@namespace/account/src/components/PhoneAndEmailVerification/utils/makeHandlePhoneKeyDown',
  () => ({
    makeHandlePhoneKeyDown: jest.fn()
  })
);
jest.mock('../../../../../utils/setGoogleAuthFormErrors', () => ({
  setGoogleAuthFormErrors: jest.fn()
}));
jest.mock('@namespace/auth', () => ({
  RECAPTCHA_PLACE: { REGISTER: 'register' },
  registerComponentsMap: {},
  useReCaptcha: jest.fn().mockImplementation(() => jest.fn())
}));
jest.mock('../../components/AuthViaSocial', () => ({
  AuthViaSocial: () => null
}));
jest.mock('../../components/HaveAnAccountField', () => ({
  HaveAnAccountField: () => null
}));
jest.mock('@namespace/auth/src/common/HaveAnAccount', () => () => null);
jest.mock('../PromoCode', () => ({
  PromoCode: () => <div>PromoCode</div>
}));
jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn().mockReturnValue(() => ({
    successNotification: jest.fn()
  }))
}));
jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useStepperCtxStore: jest.fn().mockImplementation((selector) => {
    const mockData = {
      formData: {
        secretQuestionAnswer: '',
        secretQuestion: '',
        promo: ''
      }
    };

    if (selector === 'formData') {
      return mockData.formData;
    }

    if (typeof selector === 'function') {
      return selector(mockData);
    }

    return mockData;
  }),

  useReferenceStore: jest.fn().mockImplementation((key) => {
    if (key === 'phoneCodes') {
      return [
        { iso1Code: 'UA', code: '+380' },
        { iso1Code: 'RO', code: '+40' }
      ];
    }
    return [];
  }),

  ReferenceContext: 'ReferenceContext',

  usePhoneCode: jest.fn().mockReturnValue('+380')
}));

let mockSaveUser;
jest.mock('@namespace/user', () => {
  mockSaveUser = jest.fn().mockResolvedValue({ response: { id: '1' } });
  return {
    __esModule: true,
    useSaveUser: jest.fn(() => mockSaveUser),
    useLogin: jest.fn().mockReturnValue({
      login: jest.fn()
    })
  };
});

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((msg) => msg),
    language: 'ua'
  })
}));

jest.mock('@namespace/analytics', () => ({
  __esModule: true,
  useLogAmplitude: jest.fn().mockImplementation(() => jest.fn()),
  LOG_ACTIONS: {},
  ACTION_LOCATIONS: {}
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({ login: '/register' }),
  useOtherSettings: jest.fn().mockReturnValue({
    emailDomainValidation: {}
  }),
  SiteSettingsContext: 'SiteSettingsContext'
}));

jest.mock('../hooks/useRegistrationHandlers', () => ({
  __esModule: true,
  useRegistrationHandlers: jest.fn().mockReturnValue({
    onSuccess: jest.fn(),
    onError: jest.fn()
  })
}));

jest.mock('../hooks/useGetGoogleAuthComponent', () => {
  return {
    useGetGoogleAuthComponent: () => <div data-testid="google-auth-mock" />
  };
});

describe('RegisterForm', () => {
  beforeEach(() => {
    useContext.mockImplementation((context) => {
      if (context === 'StepperContext') {
        return {
          dispatch: jest.fn(),
          stepper: {
            formData: {
              secretQuestionAnswer: '',
              secretQuestion: '',
              promo: ''
            }
          }
        };
      }
      if (context === 'SiteSettingsContext') {
        return [{ otherSettings: {}, welcomePacks: [] }];
      }
      return [];
    });
  });
  it('should send email field if tabIndex is 0', async () => {
    const props = {
      tabIndex: 0,
      language: 'ua',
      defaultCountryCode: 'UA'
    };
    const { getByTestId } = render(<RegisterForm {...props} />);
    const submitButton = getByTestId('submit-button');

    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockSaveUser).toHaveBeenCalled();
    });

    expect(mockSaveUser).toHaveBeenCalledWith({
      ...shortRegisterRestData,
      language: 'ua',
      reCaptchaData: undefined,
      confirmAge: true,
      password: undefined,
      promo: undefined,
      receiveNotifications: undefined,
      secretQuestionAnswer: '-',
      country: 'UA',
      welcomePackId: undefined,
      email: 'user@example.com'
    });
  });
  it('should send phone field if tabIndex is 1', async () => {
    const props = {
      tabIndex: 1,
      language: 'ua',
      defaultCountryCode: 'UA'
    };
    const { getByTestId } = render(<RegisterForm {...props} />);
    const submitButton = getByTestId('submit-button');

    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockSaveUser).toHaveBeenCalled();
    });

    expect(mockSaveUser).toHaveBeenCalledWith({
      ...shortRegisterRestData,
      language: 'ua',
      reCaptchaData: undefined,
      confirmAge: true,
      password: undefined,
      promo: undefined,
      receiveNotifications: undefined,
      secretQuestionAnswer: '-',
      country: 'UA',
      welcomePackId: undefined,
      phone: '+380501112233'
    });
  });
});
