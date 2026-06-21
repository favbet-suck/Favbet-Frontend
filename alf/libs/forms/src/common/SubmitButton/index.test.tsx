import {
  Control,
  FieldValues,
  FormState,
  useFormContext,
  UseFormReturn
} from 'react-hook-form';
import { fireEvent, render } from '@testing-library/react';
import useDirty from '../../hooks/useDirty';
import SubmitButton, { isDisabled } from './index';

jest.mock('../../hooks/useDirty', () => ({
  __esModule: true,
  default: jest.fn(() => false)
}));

const createMockFormState = (
  overrides: Partial<FormState<FieldValues>> = {}
): FormState<FieldValues> =>
  ({
    isDirty: false,
    isLoading: false,
    isSubmitted: false,
    isSubmitSuccessful: false,
    isSubmitting: false,
    isValidating: false,
    isValid: true,
    errors: {},
    touchedFields: {},
    dirtyFields: {},
    defaultValues: undefined,
    disabled: false,
    ...overrides
  }) as FormState<FieldValues>;

const mockFormContext: UseFormReturn<FieldValues> = {
  watch: jest.fn(),
  getValues: jest.fn(),
  getFieldState: jest.fn(),
  setError: jest.fn(),
  clearErrors: jest.fn(),
  setValue: jest.fn(),
  trigger: jest.fn(),
  reset: jest.fn(),
  resetField: jest.fn(),
  unregister: jest.fn(),
  control: {} as Control<FieldValues>,
  register: jest.fn(),
  handleSubmit: jest.fn(),
  setFocus: jest.fn(),
  formState: createMockFormState({
    isSubmitting: true,
    isValid: true,
    errors: {}
  })
} as UseFormReturn<FieldValues>;

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => mockFormContext)
}));

jest.mock('@alf/uikit', () => ({
  Button: ({ ...props }) => global.mockComponent('Button')(props)
}));

const mockUseDirty = useDirty as jest.MockedFunction<typeof useDirty>;
const mockUseFormContext = useFormContext as jest.MockedFunction<
  typeof useFormContext
>;

describe('forms/src/common/SubmitButton', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call useDirty hook', () => {
    const onClick = jest.fn();
    const formProps = { isLoading: false, loadingDisabled: true };
    const { container } = render(
      <SubmitButton onClick={onClick} formProps={formProps} />
    );
    const inputNode = container.querySelector('.button') as HTMLInputElement;
    fireEvent.click(inputNode);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(mockUseDirty).toHaveBeenCalledTimes(1);
  });

  it('should call default onClick', () => {
    const { container } = render(<SubmitButton />);
    const inputNode = container.querySelector('.button') as HTMLInputElement;
    fireEvent.click(inputNode);
    expect(mockUseDirty).toHaveBeenCalledTimes(1);
  });

  it('should call SubmitButton with error text', () => {
    const formProps = { isLoading: true, loadingOnDisabled: false };
    render(<SubmitButton value="test" formProps={formProps} />);
    expect(mockUseDirty).toHaveBeenCalledTimes(1);
  });

  it('should be enabled with enableIsValid and enableIsDirty', () => {
    const { container } = render(
      <SubmitButton enableIsValid={true} enableIsDirty={true} />
    );
    expect(container).toMatchSnapshot();
  });

  it('should be disabled with enableIsValid and not "formState.isValid"', () => {
    mockUseFormContext.mockImplementationOnce(() => ({
      ...mockFormContext,
      formState: createMockFormState({ isValid: false })
    }));

    const { container } = render(
      <SubmitButton enableIsValid={true} enableIsDirty={true} />
    );

    expect(container).toMatchSnapshot();
  });

  it('should render correctly with loadingOnDisabled', () => {
    const formProps = { loadingOnDisabled: true };
    const { container } = render(
      <SubmitButton enableIsValid={true} formProps={formProps} />
    );
    expect(container).toMatchSnapshot();
  });

  it('isDisabled: disabled', () => {
    const result = isDisabled({
      disabled: true,
      enableIsDirty: false,
      isFormChanged: false,
      enableIsValid: false,
      formState: createMockFormState()
    });

    expect(result).toBeTruthy();
  });

  it('isDisabled: enableIsDirty && !isFormChanged', () => {
    const result = isDisabled({
      disabled: false,
      enableIsDirty: true,
      isFormChanged: false,
      enableIsValid: false,
      formState: createMockFormState()
    });

    expect(result).toBeTruthy();
  });

  it('isDisabled: !enableIsDirty && !isFormChanged', () => {
    const result = isDisabled({
      disabled: false,
      enableIsDirty: false,
      isFormChanged: false,
      enableIsValid: false,
      formState: createMockFormState()
    });

    expect(result).toBeFalsy();
  });

  it('isDisabled: enableIsDirty && isFormChanged', () => {
    const result = isDisabled({
      disabled: false,
      enableIsDirty: true,
      isFormChanged: true,
      enableIsValid: false,
      formState: createMockFormState()
    });

    expect(result).toBeFalsy();
  });

  it('isDisabled: formState.isValid', () => {
    const result = isDisabled({
      disabled: false,
      enableIsDirty: true,
      isFormChanged: true,
      enableIsValid: true,
      formState: createMockFormState({ isValid: true })
    });

    expect(result).toBeFalsy();
  });

  it('isDisabled: formState.isValid: false', () => {
    const result = isDisabled({
      disabled: false,
      enableIsDirty: true,
      isFormChanged: true,
      enableIsValid: true,
      formState: createMockFormState({ isValid: false })
    });

    expect(result).toBeTruthy();
  });

  it('isDisabled: !enableIsValid, !isSubmitting', () => {
    const result = isDisabled({
      disabled: false,
      enableIsDirty: true,
      isFormChanged: true,
      enableIsValid: false,
      formState: createMockFormState({ isValid: false })
    });

    expect(result).toBeFalsy();
  });

  it('isDisabled: isValid, isFormChanged', () => {
    const result = isDisabled({
      disabled: false,
      enableIsDirty: true,
      isFormChanged: true,
      enableIsValid: false,
      formState: createMockFormState({ isValid: true })
    });

    expect(result).toBeFalsy();
  });
});
