import { fireEvent, render } from '@testing-library/react';
import DocumentDatePickerField, { FormProps } from '.';

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data) => data),
    control: null,
    formState: {
      errors: []
    },
    clearErrors: jest.fn()
  }))
}));

jest.mock('../../utils/getFormError', () => jest.fn(() => ''));

jest.mock('@namespace/i18n', () => {
  const { DateTime } = jest.requireActual('luxon');

  return {
    useI18n: jest.fn().mockReturnValue({
      t: jest.fn((value: string) => value),
      f: {
        getDateTime: jest.fn((timestamp: string) =>
          DateTime.fromSeconds(parseInt(timestamp, 10))
        ),
        getFormats: jest.fn(() => ({
          CLIENT_API: 'yyyy/MM/DD'
        }))
      }
    })
  };
});

jest.mock('../../common/DatePickerFormWrapper', () => ({
  __esModule: true,
  default: ({ ...props }) => {
    const { label } = props;
    return <input {...props} value={label} />;
  }
}));

describe('forms/src/components/DocumentDatePicker', () => {
  it('should render with date', () => {
    const mockDate = '1980/05/23';
    const { container } = render(
      <DocumentDatePickerField
        classNames={{
          className: 'input'
        }}
        name={mockDate}
        minOffsetProps={1}
        maxOffsetProps={2}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render with label', () => {
    const { container } = render(
      <DocumentDatePickerField
        classNames={{
          className: 'input'
        }}
        label="test"
        name=""
        minOffsetProps={1}
        maxOffsetProps={2}
      />
    );
    const formInput = container.querySelector('.input');
    if (formInput) {
      fireEvent.change(formInput, { target: { value: 't' } });
    }
    expect(container).toMatchSnapshot();
  });

  it('should render without props', () => {
    const { container } = render(
      <DocumentDatePickerField
        dependentName="test"
        formProps={
          {
            documentDateValidationMap: { test }
          } as FormProps
        }
        name=""
        minOffsetProps={1}
        maxOffsetProps={2}
      />
    );

    expect(container).toMatchSnapshot();
  });
});
