import { render } from '@testing-library/react';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import PasswordField from './index';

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

jest.mock('@alf/uikit', () => ({
  Input: ({ ...props }) => <input {...props} />
}));

jest.mock('../../utils/getFormError', () => jest.fn(() => ''));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data) => data),
    control: jest.fn(),
    formState: {
      errors: []
    }
  })),
  Controller: ({ ...props }) => global.mockComponent('Controller')(props)
}));

jest.mock('../../utils/password', () => ({
  passwordRules: jest.fn()
}));

jest.mock('@alf/validators', () => ({
  passwordValidator: jest.fn(),
  hasRulesError: jest.fn()
}));

jest.mock('./components/Control', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('./utils/useRulesListState', () =>
  jest.fn(() => ({
    value: []
  }))
);

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{}])
}));

jest.mock('@namespace/user', () => ({}));

describe('forms/src/components/PasswordField', () => {
  it('should call useDynamicField, useCustomError, useOnChangeValidate hooks', () => {
    render(<PasswordField name="test" />);
    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });

  it('should render with error', () => {
    const { container } = render(<PasswordField customError="error" name="" />);
    expect(container).toMatchSnapshot();
  });
});
