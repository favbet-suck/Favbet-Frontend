import { fireEvent, render } from '@testing-library/react';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import RadioGroup from './index';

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

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    formState: {
      errors: []
    },
    register: jest.fn(() => ({})),
    getValues: jest.fn(() => ({}))
  }))
}));

jest.mock('@alf/uikit', () => ({
  Radio: ({ ...props }) => global.mockComponent('Radio')(props),
  Box: ({ ...props }) => global.mockComponent('Box')(props)
}));

jest.mock('../Control', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children: React.ReactNode }) => (
    <div className="controller" {...props}>
      {children}
    </div>
  )
}));

const elements = [
  { label: 'test1', value: 'test1' },
  { label: 'test2', value: 'test2' }
];

describe('forms/src/common/RadioGroup', () => {
  it('should call useDynamicField, useCustomError, useOnChangeValidate hooks', () => {
    const { container } = render(
      <RadioGroup
        elements={elements}
        name=""
        hint=""
        rules={{}}
        formProps={{}}
      />
    );
    const inputNode = container.querySelector('.controller') as Element;
    fireEvent.click(inputNode);
    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });

  it('should call RadioGroup with error text', () => {
    render(
      <RadioGroup
        customError="error"
        elements={elements}
        label=""
        name=""
        hint=""
        rules={{}}
        formProps={{}}
      />
    );
    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });
});
