import { fireEvent, render } from '@testing-library/react';
import { useSettingsStore } from '@namespace/cms/src';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import SelectField from './index';

jest.mock('@namespace/cms/src/storeSettings', () => ({
  ...jest.requireActual('@namespace/cms/src/storeSettings'),
  useOtherSettings: jest.fn(() => ({
    amplitude: {
      web: {
        whitelist: []
      }
    }
  }))
}));

jest.mock('@namespace/cms/src/hooks/useAmplitudeSettings', () => ({
  useAmplitudeSettings: jest.fn(() => ({
    web: {
      whitelist: []
    }
  }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([
    {
      id: 1
    },
    {}
  ])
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

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true
  }))
}));

jest.mock('@namespace/user', () => ({}));

type ControllerRenderProps = {
  field: {
    onChange: jest.Mock;
    onBlur: jest.Mock;
  };
};

type ControllerProps = {
  render: (props: ControllerRenderProps) => React.ReactNode;
};

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data: unknown) => data),
    control: { setValue: jest.fn() },
    getValues: jest.fn().mockReturnValue({ key: 'value' }),
    setValue: jest.fn(),
    trigger: jest.fn(),
    formState: {
      errors: []
    }
  })),
  Controller: ({ render: ctrlRender, ...props }: ControllerProps) => (
    <div {...(props as React.HTMLAttributes<HTMLDivElement>)}>
      {ctrlRender({
        field: {
          onChange: jest.fn(),
          onBlur: jest.fn()
        }
      })}
    </div>
  )
}));

jest.mock('@alf/uikit', () => ({
  Select: (props: Record<string, unknown>) =>
    global.mockComponent('Select')(props)
}));

interface ControlProps {
  children: React.ReactNode;
  [key: string]: unknown;
}

jest.mock('../Control', () => ({
  __esModule: true,
  default: ({ children, ...props }: ControlProps) => (
    <div className="controller" {...props}>
      {children}
    </div>
  )
}));

describe('forms/src/common/SelectField', () => {
  beforeEach(() => {
    useSettingsStore.setState({
      generalRoutes: {
        promotions: '',
        promotion: '',
        tournament: ''
      }
    });
  });

  it('should call useDynamicField, useCustomError, useOnChangeValidate hooks', () => {
    const options = [
      { title: 'test1', value: 'test1' },
      { title: 'test2', value: 'test2' }
    ];
    const clearAfterChange = { test1: '', test2: '' };
    const onChange = jest.fn();
    const onBlur = jest.fn();
    const { container } = render(
      <SelectField
        name="test"
        classNames={{ wrapperClassName: 'select' }}
        onChange={onChange}
        onBlur={onBlur}
        options={options}
        clearAfterChange={clearAfterChange}
      />
    );
    const containerNode = container.querySelector('.controller') as Element;
    fireEvent.click(containerNode);
    const inputNode = container.querySelector('.select') as Element;
    fireEvent.change(inputNode, 'test1');
    fireEvent.blur(inputNode);
    expect(onBlur).toHaveBeenCalledTimes(1);
    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });

  it('should call SelectField with error text', () => {
    render(<SelectField name="test" customError="error" label="" />);
    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });
});
