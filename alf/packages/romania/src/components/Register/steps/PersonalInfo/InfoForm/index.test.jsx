import { useEffect } from 'react';
import { fireEvent, render } from '@testing-library/react';
import {
  StepperProvider,
  usePhoneCode,
  useStepperCtxActions,
  useStepperCtxStore
} from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useNotificationsStore } from '@namespace/notifications';
import InfoForm from './index';

let mockCustomNotification;
let mockRemoveNotification;

jest.mock('@namespace/notifications', () => {
  mockCustomNotification = jest.fn();
  mockRemoveNotification = jest.fn();

  return {
    NOTIFICATION_TYPES: {
      DATE_OF_BIRTH: 'DATE_OF_BIRTH'
    },
    useNotifications: jest.fn().mockImplementation(() => ({
      customNotification: mockCustomNotification,
      errorNotification: jest.fn()
    })),
    notificationsActions: {
      removeNotification: mockRemoveNotification
    },
    useNotificationsStore: jest.fn().mockReturnValue([])
  };
});

jest.mock('@namespace/auth', () => ({
  REGISTER_COMPONENTS_TYPES: {
    BACK_BUTTON: 'BACK_BUTTON'
  }
}));

let mockFormBuilder;

jest.mock('@namespace/forms', () => {
  const actual = jest.requireActual('@namespace/forms');

  mockFormBuilder = jest.fn().mockImplementation((props) => (
    <div {...props}>
      FormBuilder
      <button data-testid="submit-button" onClick={props.onSubmit}>
        Submit
      </button>
    </div>
  ));

  return {
    ...actual,
    FormBuilder: mockFormBuilder,
    useFormMethods: jest.fn(() => ({
      watch: jest.fn(),
      setValue: jest.fn(),
      clearErrors: jest.fn(),
      setError: jest.fn(),
      getValues: jest.fn(),
      formState: { errors: {} }
    }))
  };
});

jest.mock('./hooks/useRegions', () => ({
  useRegions: jest.fn().mockReturnValue([
    { region: 'ALBA', cities: ['ABRUD', 'ABRUD-SAT'] },
    { region: 'ARAD', cities: ['ARAD', 'ACIUTA'] }
  ])
}));

jest.mock('@namespace/common', () => {
  const actual = jest.requireActual('@namespace/common');

  return {
    ...actual,
    usePhoneCode: jest.fn()
  };
});

const InitStepperData = ({ children }) => {
  const { SET_FORM_DATA } = useStepperCtxActions();

  const { GO_TO_STEP } = useStepperCtxActions();

  const formData = useStepperCtxStore('formData');
  const errorFields = useStepperCtxStore('errorFields');

  useEffect(() => {
    SET_FORM_DATA({
      firstName: '',
      lastName: '',
      middleName: '',
      gender: 'mr',
      birthdate: '',
      pin: '',
      region: '',
      city: '',
      address: '',
      pep: false,
      pepGround: '',
      pepPosition: '',
      phone: { isoCode: '', number: '+40' }
    });

    GO_TO_STEP(1, {}, { phone: undefined, pin: undefined, region: undefined });
  }, []);

  if (formData == null || errorFields == null) {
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

describe('InfoForm', () => {
  const onStepSuccess = jest.fn();
  const onGoBack = jest.fn();

  beforeEach(() => {
    jest.mocked(usePhoneCode).mockReturnValue('+40');

    jest.clearAllMocks();
    onStepSuccess.mockClear();
    onGoBack.mockClear();
  });

  it('should show DATE_OF_BIRTH notification if CNP has accountingMessages.accounting_error_1547 error message', () => {
    useFormMethods.mockReturnValue({
      watch: jest.fn(),
      setValue: jest.fn(),
      clearErrors: jest.fn(),
      setError: jest.fn(),
      formState: {
        errors: {
          pin: { message: 'accountingMessages.accounting_error_1547' }
        }
      }
    });

    renderWithStepper(
      <InfoForm onStepSuccess={onStepSuccess} onGoBack={onGoBack} />
    );

    expect(mockCustomNotification).toHaveBeenLastCalledWith({
      notificationType: 'DATE_OF_BIRTH',
      timeout: null
    });
  });

  it('should not show DATE_OF_BIRTH notification if CNP does not have accountingMessages.accounting_error_1547 error message', () => {
    useFormMethods.mockReturnValue({
      watch: jest.fn(() => false),
      setValue: jest.fn(),
      clearErrors: jest.fn(),
      setError: jest.fn(),
      formState: {
        errors: {
          pin: {
            message: 'some error'
          }
        }
      }
    });

    renderWithStepper(
      <InfoForm onStepSuccess={onStepSuccess} onGoBack={onGoBack} />
    );

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('should remove DATE_OF_BIRTH notification on component unmount', () => {
    useNotificationsStore.mockReturnValue([
      {
        notificationType: 'DATE_OF_BIRTH'
      }
    ]);

    const { unmount } = renderWithStepper(
      <InfoForm onStepSuccess={onStepSuccess} onGoBack={onGoBack} />
    );

    unmount();

    expect(mockRemoveNotification).toHaveBeenCalledWith('DATE_OF_BIRTH');
  });

  it('should call onStepSuccess with correct birthdate and gender', () => {
    FormBuilder.mockImplementation(({ onSubmit }) => {
      const formData = {
        birthdate: 'outdated birthdate',
        gender: 'outdated gender'
      };

      return (
        <button data-testid="submit-button" onClick={() => onSubmit(formData)}>
          Submit
        </button>
      );
    });

    useFormMethods.mockImplementation(() => ({
      watch: jest.fn(() => false),
      setValue: jest.fn(),
      clearErrors: jest.fn(),
      setError: jest.fn(),
      getValues: jest.fn().mockImplementation((field) => {
        if (field === 'birthdate') {
          return 'actual birthdate';
        }
        if (field === 'gender') {
          return 'actual gender';
        }
        return '';
      }),
      formState: {
        errors: {}
      }
    }));

    const { getByTestId } = renderWithStepper(
      <InfoForm onStepSuccess={onStepSuccess} onGoBack={onGoBack} />
    );

    fireEvent.click(getByTestId('submit-button'));

    expect(onStepSuccess).toHaveBeenCalledWith(
      expect.objectContaining({
        birthdate: 'actual birthdate',
        gender: 'actual gender'
      })
    );
  });

  it('should render with props dataRole: "first-name"', () => {
    renderWithStepper(<InfoForm />);

    const props = mockFormBuilder.mock.calls[0][0];
    const { components } = props;
    const firstNameInput = components.find(
      (component) => component.name === 'firstName'
    );

    expect(firstNameInput).toEqual({
      name: 'firstName',
      type: FORM_COMPONENTS_TYPES.NAME_INPUT,
      'data-role': 'first-name',
      label: 'register.steps.personalInfo.enterPersonals',
      placeholder: 'register.steps.personalInfo.firstName',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm',
      isClearErrorsOnChange: true
    });
  });

  it('should render with props dataRole: "last-name"', () => {
    renderWithStepper(<InfoForm />);

    const props = mockFormBuilder.mock.calls[0][0];
    const { components } = props;
    const lastNameInput = components.find(
      (component) => component.name === 'lastName'
    );

    expect(lastNameInput).toEqual({
      name: 'lastName',
      type: FORM_COMPONENTS_TYPES.NAME_INPUT,
      'data-role': 'last-name',
      placeholder: 'register.steps.personalInfo.lastName',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm',
      isClearErrorsOnChange: true,
      classNames: {
        wrapperClassName: ''
      }
    });
  });

  it('should render with props dataRole: "cnp"', () => {
    renderWithStepper(<InfoForm />);

    const props = mockFormBuilder.mock.calls[0][0];
    const { components } = props;
    const pinInput = components.find((component) => component.name === 'pin');

    expect(pinInput).toEqual({
      name: 'pin',
      type: FORM_COMPONENTS_TYPES.PIN_CODE_INPUT,
      'data-role': 'cnp',
      placeholder: 'register.steps.personalInfo.pin',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.MIN_LENGTH_VALIDATOR,
          parameters: [13, 'web.registration.validation.cnp']
        }
      ],
      size: 'm',
      isClearErrorsOnChange: true,
      isForAllCountries: true,
      parseOnBlur: true,
      classNames: {
        wrapperClassName: 'pinWrapper'
      },
      onFocus: expect.any(Function),
      onBlur: expect.any(Function),
      externalValidator: expect.any(Function)
    });
  });

  it('should render with props dataRole: "region"', () => {
    renderWithStepper(<InfoForm />);

    const props = mockFormBuilder.mock.calls[0][0];
    const { components } = props;
    const regionInput = components.find(
      (component) => component.name === 'region'
    );

    expect(regionInput).toEqual({
      name: 'region',
      type: 'REGIONS_SELECT',
      'data-role': 'region',
      regions: expect.any(Array),
      label: 'register.steps.welcome.personalInfo.address',
      placeholder: 'web.registration.steps.personalInfo.regionplaceholder',
      validationTypes: [
        { type: 'VALID_LIST_VALUE', parameters: expect.any(Array) }
      ],
      size: 'm',
      inputClassName: false
    });
  });

  it('should render with props dataRole: "city"', () => {
    renderWithStepper(<InfoForm />);

    const props = mockFormBuilder.mock.calls[0][0];
    const { components } = props;
    const cityInput = components.find((component) => component.name === 'city');

    expect(cityInput).toEqual({
      name: 'city',
      type: 'CITIES_SELECT',
      'data-role': 'city',
      region: false,
      regionsList: expect.any(Array),
      placeholder: 'register.steps.personalInfo.city',
      validationTypes: [
        { type: 'VALID_LIST_VALUE', parameters: expect.any(Array) }
      ],
      size: 'm',
      inputClassName: false,
      disabled: true,
      classNames: { containerClassName: 'citiesSelect' }
    });
  });

  it('should render with props dataRole: "address"', () => {
    renderWithStepper(<InfoForm />);

    const props = mockFormBuilder.mock.calls[0][0];
    const { components } = props;
    const addressInput = components.find(
      (component) => component.name === 'address'
    );

    expect(addressInput).toEqual({
      name: 'address',
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      'data-role': 'address',
      placeholder: 'register.steps.personalInfo.address',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.ADDRESS
      ],
      size: 'm',
      isClearErrorsOnChange: true,
      classNames: {
        wrapperClassName: ''
      }
    });
  });
});
