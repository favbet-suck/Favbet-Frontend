import { fireEvent, render } from '@testing-library/react';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import InputField from './index';

jest.mock('../../hooks/useDynamicField', () => ({
  __esModule: true,
  default: jest.fn()
}));

jest.mock('../../hooks/useCustomError', () => ({
  __esModule: true,
  default: jest.fn((customError = '') => ({
    errorMessage: customError,
    customErrorHandler: jest.fn()
  }))
}));

jest.mock('../../hooks/useOnChangeValidate', () => ({
  __esModule: true,
  default: jest.fn()
}));

jest.mock('../../hooks/useInstantValidation', () => ({
  __esModule: true,
  default: jest.fn()
}));

jest.mock('../../utils/getFormError', () => jest.fn(() => ''));

type ControllerProps = {
  render: (props: { field: Record<string, unknown> }) => React.ReactNode;
  [key: string]: unknown;
};

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    control: null,
    formState: {
      errors: []
    },
    watch: jest.fn(),
    setValue: jest.fn(),
    clearErrors: jest.fn()
  })),
  Controller: ({ render: ctrlRender, ...props }: ControllerProps) => (
    <div {...props}>{ctrlRender({ field: {} })}</div>
  )
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{}])
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('@alf/uikit', () => {
  const Input = (props: { onClean?: (value?: string) => void }) => {
    const { onClean = () => {} } = props;
    const handleEvent = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e?.currentTarget?.value?.toString().trim()
        ? e.currentTarget.value
        : undefined;
      onClean(value);
    };

    return <input {...props} className="inputField" onChange={handleEvent} />;
  };
  return {
    Input: jest.fn((props: { onClean?: (value?: string) => void }) => (
      <Input {...props} />
    ))
  };
});

jest.mock('../Control', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props} className="controller">
      {children}
    </div>
  )
}));

describe('forms/src/common/InputField', () => {
  it('should call useDynamicField, useCustomError, useOnChangeValidate hooks', () => {
    const { container } = render(<InputField name="test" />);
    const inputNode = container.querySelector('.controller') as Element;
    fireEvent.click(inputNode);
    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });

  it('should call onClean method with default value', () => {
    const { container } = render(<InputField name="test" />);
    const inputNode = container.querySelector('.inputField') as Element;
    fireEvent.change(inputNode, {
      target: { value: ' ' }
    });
    expect(container).toMatchSnapshot();
  });

  it('should call onClean method with value=123', () => {
    const { container } = render(<InputField name="test" />);
    const inputNode = container.querySelector('.inputField') as Element;
    fireEvent.change(inputNode, {
      target: { value: '123' }
    });
    expect(container).toMatchSnapshot();
  });

  it('should call InputField with error text', () => {
    render(<InputField name="test" customError="error" inputType="hidden" />);
    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });
});
