import { render } from '@testing-library/react';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import CheckboxField from './index';

jest.mock('../../hooks/useDynamicField', () => ({
  __esModule: true,
  default: jest.fn()
}));

jest.mock('../../hooks/useCustomError', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    errorMessage: '',
    customErrorHandler: jest.fn()
  }))
}));

jest.mock('../../hooks/useOnChangeValidate', () => ({
  __esModule: true,
  default: jest.fn()
}));

jest.mock('../../utils/getFormError', () => jest.fn());

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data) => data),
    control: null,
    formState: {
      errors: []
    }
  })),
  Controller:
    () =>
    ({ ...props }) =>
      global.mockComponent('Controller')(props)
}));

jest.mock('@alf/uikit', () => ({
  Checkbox: ({ ...props }) => global.mockComponent('Checkbox')(props)
}));

jest.mock('../Control', () => ({
  __esModule: true,
  default: ({ ...props }) => global.mockComponent('Control')(props)
}));

describe('forms/src/common/CheckboxField', () => {
  it('should call useDynamicField, useCustomError, useOnChangeValidate hooks', () => {
    render(<CheckboxField name="" rules={{}} />);
    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });
});
