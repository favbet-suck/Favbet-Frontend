import { fireEvent, render } from '@testing-library/react';
import DatePickerField from './index';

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

jest.mock('../../common/DatePickerFormWrapper', () =>
  jest.fn((props) => {
    const Input = ({ ...prop }) => {
      const { onChange = () => {} } = prop;
      const handleEvent = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e?.currentTarget?.value;
        let newValue: string | Date = value;
        if (value === 'object') {
          newValue = new Date('1980/05/23');
        } else if (!value.trim()) {
          newValue = '';
        }
        onChange(newValue);
      };

      return <input {...prop} className="dateField" onChange={handleEvent} />;
    };

    return <Input {...props} />;
  })
);

jest.mock('@namespace/i18n', () => {
  const { DateTime } = jest.requireActual('luxon');

  return {
    useI18n: jest.fn().mockReturnValue({
      t: jest.fn((value) => value),
      f: {
        getDateTime: jest.fn((timestamp) =>
          DateTime.fromSeconds(parseInt(timestamp, 10))
        ),
        getFormats: jest.fn(() => ({
          CLIENT_API: 'yyyy/MM/DD'
        }))
      }
    })
  };
});

jest.mock('../../hooks/useCustomError', () => ({
  __esModule: true,
  default: jest.fn((customError = '') => ({
    errorMessage: customError,
    customErrorHandler: jest.fn()
  }))
}));

describe('forms/src/components/DatePickerField', () => {
  it('should render with date', () => {
    const mockDate = '1980/05/23';
    const { container } = render(<DatePickerField name={mockDate} />);
    const dateNode = container.querySelector('.dateField') as Element;
    fireEvent.change(dateNode, { target: { value: mockDate } });

    expect(container).toMatchSnapshot();
  });

  it('should render with label', () => {
    const { container } = render(<DatePickerField label="test" name="" />);
    const formInput = container.querySelector('.dateField') as Element;
    fireEvent.change(formInput, { target: { value: ' ' } });
    expect(container).toMatchSnapshot();
  });

  it('should render without props', () => {
    const { container } = render(<DatePickerField name="" />);
    const formInput = container.querySelector('.dateField') as Element;
    fireEvent.change(formInput, { target: { value: 'object' } });
    expect(container).toMatchSnapshot();
  });
});
