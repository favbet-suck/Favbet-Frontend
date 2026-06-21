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

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    control: null,
    formState: {
      errors: []
    },
    watch: jest.fn(),
    setValue: jest.fn()
  })),
  Controller: ({
    render: ctrlRender,
    ...props
  }: {
    render: (props: { field: Record<string, unknown> }) => React.ReactNode;
  }) => (
    <div {...(props as React.HTMLAttributes<HTMLDivElement>)}>
      {ctrlRender({ field: {} })}
    </div>
  )
}));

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

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{}])
}));

jest.mock('@namespace/user', () => ({}));

describe('forms/src/common/InputField', () => {
  it('should call "useDynamicField" hook', () => {
    const name = 'random-name';
    const dynamicValues = { [name]: 'random-value' };
    const formProps = { dynamicValues };
    const { container } = render(
      <InputField name={name} formProps={formProps} />
    );
    const inputNode = container.querySelector('.controller');
    const data = {
      name,
      dynamicFieldData: dynamicValues[name]
    };

    (inputNode as HTMLElement).click();

    expect(useDynamicField).toHaveBeenNthCalledWith(1, data);
  });

  it('should call "useCustomError" hook', () => {
    const customError = 'random-custom-error';
    const { container } = render(
      <InputField name="test" customError={customError} />
    );
    const inputNode = container.querySelector('.controller');

    (inputNode as HTMLElement).click();

    expect(useCustomError).toHaveBeenNthCalledWith(1, customError);
  });

  it('should call "useOnChangeValidate" hook', () => {
    const name = 'random-name';
    const isOnChangeValidation = true;
    const { container } = render(
      <InputField name={name} isOnChangeValidation={isOnChangeValidation} />
    );
    const inputNode = container.querySelector('.controller');
    const data = { name, isOnChangeValidation };

    (inputNode as HTMLElement).click();

    expect(useOnChangeValidate).toHaveBeenNthCalledWith(1, data);
  });

  it('should call onClean method with default value', () => {
    const { container } = render(<InputField name="test" />);
    const inputNode = container.querySelector('.inputField');
    fireEvent.change(inputNode as Element, {
      target: { value: ' ' }
    });
    expect(container).toMatchSnapshot();
  });

  it('should call onClean method with value=123', () => {
    const { container } = render(<InputField name="test" />);
    const inputNode = container.querySelector('.inputField');
    fireEvent.change(inputNode as Element, {
      target: { value: '123' }
    });
    expect(container).toMatchSnapshot();
  });
});
