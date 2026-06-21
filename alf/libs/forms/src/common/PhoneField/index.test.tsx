import React, { FocusEvent, ReactNode } from 'react';
import { RegisterOptions } from 'react-hook-form';
import { fireEvent, render } from '@testing-library/react';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import PhoneField, { isSubmit } from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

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

jest.mock('../../utils/getFormError', () => jest.fn(() => ''));

interface ControllerProps {
  rules?: {
    validate?: () => void;
  };
  [key: string]: unknown;
}

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data: unknown) => ({ number: data })),
    control: null,
    formState: {
      errors: []
    },
    clearErrors: jest.fn()
  })),
  Controller: ({ rules, ...props }: ControllerProps) => (
    <input {...props} onClick={rules?.validate} className="controller" />
  )
}));

jest.mock('@alf/uikit', () => ({
  Phone: ({ ...props }) => <div {...props} />
}));

interface ControlProps {
  children: ReactNode;
  [key: string]: unknown;
}

jest.mock('../Control', () => ({
  __esModule: true,
  default: ({ children, ...props }: ControlProps) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{}])
}));

jest.mock('@namespace/user', () => ({}));

describe('forms/src/common/PhoneField', () => {
  it('should call useDynamicField, useCustomError, useOnChangeValidate hooks', () => {
    const { container } = render(<PhoneField name="phone" />);
    const firstChild = container.firstChild as HTMLElement;
    fireEvent.click(firstChild);
    const controllerNode = container.querySelector('.controller');
    fireEvent.change(controllerNode as Element, {
      target: { value: [{ number: '', code: '' }] }
    });
    fireEvent.click(controllerNode as Element, {
      target: { value: '111' }
    });
    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });

  it('should render field with minLength error', () => {
    const error = 'error';
    const { container } = render(
      <PhoneField
        name="phone"
        customError={error}
        rules={
          { minLength: { value: 4, message: [] } } as unknown as RegisterOptions
        }
      />
    );
    const controllerNode = container.querySelector('.controller') as Element;
    fireEvent.change(controllerNode, {
      target: { value: [{ number: '', code: '' }] }
    });
    fireEvent.click(controllerNode, {
      target: { value: '111' }
    });
    expect(container).toMatchSnapshot();
  });

  it('should render field with maxLength error', () => {
    const error = 'error';
    const { container } = render(
      <PhoneField
        name="phone"
        customError={error}
        rules={
          {
            minLength: { value: 2, message: [] },
            maxLength: { value: 2, message: [] }
          } as unknown as RegisterOptions
        }
      />
    );
    const controllerNode = container.querySelector('.controller') as Element;
    fireEvent.click(controllerNode, {
      target: { value: '111' }
    });
    expect(container).toMatchSnapshot();
  });

  it('should render field without error', () => {
    const error = 'error';
    const { container } = render(
      <PhoneField
        name="phone"
        customError={error}
        rules={
          {
            minLength: { value: 2, message: [] },
            maxLength: { value: 4, message: [] }
          } as unknown as RegisterOptions
        }
      />
    );
    const controllerNode = container.querySelector('.controller') as Element;
    fireEvent.click(controllerNode, {
      target: { value: '111' }
    });
    expect(container).toMatchSnapshot();
  });

  it('should render field without validate value', () => {
    const { container } = render(<PhoneField name="phone" />);
    const controllerNode = container.querySelector('.controller') as Element;
    fireEvent.click(controllerNode, {
      target: { value: '' }
    });
    expect(container).toMatchSnapshot();
  });

  it('should render with name', () => {
    const { container } = render(<PhoneField name="123" />);
    expect(container).toMatchSnapshot();
  });

  it('isSubmit: no related target', () => {
    const result = isSubmit({} as FocusEvent<HTMLElement>);
    expect(result).toBeFalsy();
  });

  it('isSubmit: not button', () => {
    const mockEvent = {
      relatedTarget: {
        getAttribute: () => 'tel'
      }
    } as unknown as FocusEvent<HTMLElement>;
    const result = isSubmit(mockEvent);
    expect(result).toBeFalsy();
  });

  it('isSubmit: submit', () => {
    const mockEvent = {
      relatedTarget: {
        getAttribute: () => 'submit'
      }
    } as unknown as FocusEvent<HTMLElement>;
    const result = isSubmit(mockEvent);
    expect(result).toBeTruthy();
  });
});
