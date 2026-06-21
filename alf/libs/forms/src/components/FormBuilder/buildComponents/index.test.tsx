import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES
} from '../../../constants';
import buildComponents from './index';

jest.mock('../componentsMap', () => ({ formComponentsMap: {} }));

jest.mock('@namespace/user', () => ({
  checkAddress: () => jest.fn(() => Promise.resolve(true)),
  checkCity: () => jest.fn(() => Promise.resolve(true)),
  checkPhone: () => jest.fn(() => Promise.resolve(true)),
  checkZip: () => jest.fn(() => Promise.resolve(true)),
  checkEmail: () => jest.fn(() => Promise.resolve(true)),
  checkPassword: () => jest.fn(() => Promise.resolve(true)),
  checkUsername: () => jest.fn(() => Promise.resolve(true)),
  checkIban: () => jest.fn(() => Promise.resolve(true))
}));

// MUST BE THAT WAY
jest.mock('@alf/validators', () => ({
  ...jest.requireActual('@alf/validators'),
  passValidationRules: /^[*+]$/,
  patterns: [],
  hasRulesError: jest.fn(() => false)
}));

jest.mock('../../../common/SelectField', () => ({
  __esModule: true,
  default: ({ ...props }) => <select {...props} />
}));

jest.mock('../../../common/InputField', () => ({
  __esModule: true,
  default: ({ ...props }) => <input {...props} />
}));

jest.mock('../../../common/RadioGroup', () => ({
  __esModule: true,
  default: ({
    elements,
    ...props
  }: {
    elements: { label?: string; value?: string | number }[];
  }) =>
    elements.map((el, index) => (
      <input
        type="radio"
        key={el.label || el.value || index}
        {...props}
        {...el}
      />
    ))
}));

jest.mock('../../../common/SubmitButton', () => ({
  __esModule: true,
  default: ({ ...props }) => <button type="submit" {...props} />
}));

jest.mock('../../../common/CheckboxField', () => ({
  __esModule: true,
  default: ({ ...props }) => <input type="checkbox" {...props} />
}));

jest.mock('../../../common/TextareaField', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children: React.ReactNode }) => (
    <textarea {...props}>{children}</textarea>
  )
}));

jest.mock('../../../common/PhoneField', () => ({
  __esModule: true,
  default: ({ ...props }) => <input {...props} />
}));

jest.mock('../../../common/InfoMessage', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../../common/FormRow', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../../common/Button', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children: React.ReactNode }) => (
    <button {...props}>{children}</button>
  )
}));

jest.mock('../../NameFieldInput', () => ({
  NameFieldInput: ({ ...props }) => <input {...props} />
}));

jest.mock('../../RegCountrySelect', () => ({
  RegCountrySelect: ({ ...props }) => <input {...props} />
}));

jest.mock('../../RegSecretQuestionSelect', () => ({
  RegSecretQuestionSelect: ({ ...props }) => <input {...props} />
}));

jest.mock('../../RegDatePickerField', () => ({
  RegDatePickerField: ({ ...props }) => <input {...props} />
}));

jest.mock('../../DocumentDatePickerField', () => ({
  DocumentDatePickerField: ({ ...props }) => <input {...props} />
}));

jest.mock('../../RegPhoneField', () => ({
  RegPhoneField: ({ ...props }) => <input {...props} />
}));

jest.mock('../../MiddleNameInput', () => ({
  MiddleNameInput: ({ ...props }) => <input {...props} />
}));

jest.mock('../../PinCodeInput', () => ({
  PinCodeInput: ({ ...props }) => <input {...props} />
}));

jest.mock('../../RegSecretAnswerFieldInput', () => ({
  RegSecretAnswerFieldInput: ({ ...props }) => <input {...props} />
}));

jest.mock('../../PasswordField', () => ({
  PasswordField: ({ ...props }) => <input {...props} />
}));

jest.mock('../../CaptchaField', () => ({
  CaptchaField: ({ ...props }) => <input {...props} />
}));

jest.mock('../../AmountInputField', () => ({
  AmountInputField: ({ ...props }) => <input {...props} />
}));

jest.mock('../../DatePickerField', () => ({
  DatePickerField: ({ ...props }) => <input {...props} />
}));

jest.mock('../../DocumentNumber', () => ({
  DocumentNumber: ({ ...props }) => <input {...props} />
}));

jest.mock('../../RepeatPasswordField', () => ({
  RepeatPasswordField: ({ ...props }) => <input {...props} />
}));

jest.mock('../../GenderButtonGroup', () => ({
  GenderButtonGroup: ({ ...props }) => <input {...props} />
}));

describe('buildComponents', () => {
  const components = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'card',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: 'fakeComponent',
      name: 'fake'
    }
  ];

  it('should call buildComponents with components', () => {
    const result = buildComponents({ components });
    expect(result).toHaveLength(components.length);
  });

  it('should call buildComponents without props', () => {
    const result = buildComponents();
    expect(result).toHaveLength(0);
  });

  it('should buildComponents with FORM_ROW', () => {
    const componentsList = [
      {
        type: FORM_COMPONENTS_TYPES.FORM_ROW,
        name: 'fastLogin',
        fields: [
          {
            type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
            name: 'email'
          }
        ]
      }
    ];
    const result = buildComponents({ components: componentsList });
    expect(result).toHaveLength(1);
  });

  it('should buildComponents with FORM_ROW without name', () => {
    const componentsList = [
      {
        type: FORM_COMPONENTS_TYPES.FORM_ROW,
        fields: [
          {
            type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
            name: 'email'
          }
        ]
      }
    ];
    const result = buildComponents({ components: componentsList });
    expect(result).toHaveLength(1);
  });
});
