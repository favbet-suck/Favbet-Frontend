import { fireEvent, render } from '@testing-library/react';
import useCustomError from '../../hooks/useCustomError';
import RegDatePickerField from './index';

jest.mock('../../hooks/useCustomError', () => ({
  __esModule: true,
  default: jest.fn((customError = '') => ({
    errorMessage: customError,
    customErrorHandler: jest.fn()
  }))
}));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data) => data),
    control: jest.fn(),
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
        onChange([newValue]);
      };

      return <input {...prop} className="dateField" onChange={handleEvent} />;
    };

    return <Input {...props} />;
  })
);

jest.mock('../../hooks/useCustomError', () => ({
  __esModule: true,
  default: jest.fn((customError = '') => ({
    errorMessage: customError,
    customErrorHandler: jest.fn()
  }))
}));

jest.mock('@namespace/i18n', () => {
  const { DateTime } = jest.requireActual('luxon');

  return {
    useI18n: jest.fn().mockReturnValue({
      t: jest.fn((text) => text),
      f: {
        getDateTime: jest.fn((timestamp) =>
          DateTime.fromSeconds(parseInt(timestamp, 10))
        ),
        getFormats: jest.fn(() => ({
          CLIENT_API: 'dd.MM.yyyy | HH:mm'
        }))
      }
    })
  };
});

describe('forms/src/components/RegDatePickerField', () => {
  it('should work with string data', () => {
    const { container } = render(<RegDatePickerField name="test" />);
    const dateNode = container.querySelector('.dateField') as Element;
    fireEvent.change(dateNode, { target: { value: '23-05-1980' } });
    expect(useCustomError).toHaveBeenCalledTimes(1);
  });

  it('should work with empty string data', () => {
    const { container } = render(<RegDatePickerField name="" />);
    const dateNode = container.querySelector('.dateField') as Element;
    fireEvent.change(dateNode, { target: { value: ' ' } });
    expect(container).toMatchSnapshot();
  });

  it('should work with object data', () => {
    const mockDate = '1980/05/23';
    const { container } = render(<RegDatePickerField name={mockDate} />);
    const dateNode = container.querySelector('.dateField') as Element;
    fireEvent.change(dateNode, { target: { value: 'object' } });
    expect(container).toMatchSnapshot();
  });
});
