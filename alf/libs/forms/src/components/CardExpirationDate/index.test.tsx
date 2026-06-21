import { render } from '@testing-library/react';
import CardExpirationDate from './index';

jest.mock('@namespace/i18n', () => {
  const f = {
    getDateTime: jest.fn(() => ({
      toJSDate: jest.fn()
    })),
    toFormat: jest.fn(),
    getFormats: jest.fn(() => ({
      DATE_FORMATS_TYPES: {
        CLIENT_API: ''
      }
    }))
  };

  return {
    useI18n: jest.fn().mockReturnValue({
      f,
      t: jest.fn((value) => value)
    })
  };
});

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => ({
    clearErrors: jest.fn()
  }))
}));

const mockClearErrors = jest.fn();

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    formState: {
      errors: []
    },
    watch: jest.fn(),
    clearErrors: mockClearErrors
  }))
}));

type OnBlurFn = (setErrorType: jest.Mock, currentError: string | null) => void;

let capturedOnBlur: OnBlurFn;

jest.mock(
  '../KeyboardDatePickerField',
  () =>
    ({
      dateValueFormat,
      onBlur
    }: {
      dateValueFormat: string;
      onBlur: OnBlurFn;
    }) => {
      capturedOnBlur = onBlur;
      return (
        <div
          data-testid="keyboard-date-picker-field"
          data-dateValueFormat={dateValueFormat}
        />
      );
    }
);

describe('forms/src/components/CardExpirationDate', () => {
  beforeEach(() => {
    mockClearErrors.mockClear();
  });

  it('should render KeyboardDatePickerField component', () => {
    const { getByTestId } = render(<CardExpirationDate name="" />);

    const cardExpirationDateComponent = getByTestId(
      'keyboard-date-picker-field'
    );

    expect(cardExpirationDateComponent).toBeInTheDocument();
  });

  it('the date should be displayed in "MM/yy" format', () => {
    const { getByTestId } = render(
      <CardExpirationDate isMinDateCardCheckDisabled={true} name="" />
    );

    const cardExpirationDateComponent = getByTestId(
      'keyboard-date-picker-field'
    );

    const dateValueFormatProps = cardExpirationDateComponent.getAttribute(
      'data-dateValueFormat'
    );

    expect(dateValueFormatProps).toBe('MM/yy');
  });

  it('clears date field errors when blur happens without validation error', () => {
    const name = 'expirationDate';
    render(<CardExpirationDate name={name} />);

    capturedOnBlur(jest.fn(), null);

    expect(mockClearErrors).toHaveBeenCalledWith([name, 'dateField']);
  });

  it('should call setErrorType with dateField and error payload when onBlur is called with truthy currentError', () => {
    const setErrorType = jest.fn();
    const errorMessage = 'Invalid date';
    render(<CardExpirationDate name="expirationDate" />);

    capturedOnBlur(setErrorType, errorMessage);

    expect(setErrorType).toHaveBeenCalledWith('dateField', {
      type: 'dateFieldError',
      message: errorMessage
    });
  });
});
