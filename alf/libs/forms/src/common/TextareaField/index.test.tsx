import { fireEvent, render } from '@testing-library/react';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import Textarea from './index';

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
  Textarea:
    () =>
    ({ ...props }) =>
      global.mockComponent('Textarea')(props)
}));

jest.mock('../Control', () => ({
  __esModule: true,
  default: ({ ...props }) => global.mockComponent('Control')(props)
}));

describe('forms/src/common/Textarea', () => {
  it('should call useDynamicField, useCustomError, useOnChangeValidate hooks', () => {
    const { container } = render(
      <Textarea name="" placeholder="" rules={{}} formProps={{}} />
    );
    const firstChild = container.firstChild as HTMLElement;
    fireEvent.click(firstChild);

    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });

  it('should call Textarea with error text', () => {
    render(
      <Textarea
        customError="error"
        name=""
        placeholder=""
        rules={{}}
        formProps={{}}
      />
    );
    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });
});
