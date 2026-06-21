import { fireEvent, render } from '@testing-library/react';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import AmountInputField from './index';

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

jest.mock('@namespace/analytics', () => ({
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn()),
  LOG_ACTIONS: {}
}));

jest.mock('../../hooks/useOnChangeValidate', () => ({
  __esModule: true,
  default: jest.fn()
}));

jest.mock('../../utils/getFormError', () => jest.fn(() => ''));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data) => data),
    control: null,
    formState: {
      errors: []
    },
    setValue: jest.fn(),
    trigger: jest.fn(() => Promise.resolve(true))
  })),
  Controller: ({
    render: renderCb
  }: {
    render: (params: Record<string, unknown>) => React.ReactNode;
  }) => {
    const params = { field: { onChange: jest.fn, onBlur: jest.fn } };
    return renderCb(params);
  }
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    hasCurrencyConvertation: false,
    payments: {}
  })
}));

jest.mock('@alf/uikit', () => ({
  Input: ({ ...props }) => <input {...props} />,
  Box: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  AText: ({ ...props }) => global.mockComponent('AText')(props)
}));

jest.mock('../../common/Control', () => ({
  __esModule: true,
  default: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('./components/AutoAmount', () => ({
  __esModule: true,
  default: ({ ...props }) => {
    const { setValue: onClick } = props;
    const newProps = { onClick, ...props };

    return <div className="autoAmount" {...newProps} />;
  }
}));

jest.mock('@namespace/payments-sw', () => ({
  usePaymentsStore: jest.fn().mockReturnValue('deposit'),
  STORE_PROPS: {},
  PAYMENT_TYPES: {}
}));

let mockMakeHandleChange: jest.Mock;
jest.mock('./utils/makeHandleChange', () => {
  mockMakeHandleChange = jest.fn();
  return { makeHandleChange: mockMakeHandleChange };
});

describe('forms/src/components/AmountInputField', () => {
  it('should call useDynamicField, useCustomError, useOnChangeValidate hooks', () => {
    const currency = 'HRN';
    render(<AmountInputField currency={currency} name="" />);
    expect(useDynamicField).toHaveBeenCalledTimes(1);
    expect(useCustomError).toHaveBeenCalledTimes(1);
    expect(useOnChangeValidate).toHaveBeenCalledTimes(1);
  });

  it('should render AutoAmountComponent component', () => {
    const autoamount = [10, 20, 30];
    const { container } = render(
      <AmountInputField customError="error" autoAmount={autoamount} name="" />
    );
    const formNode = container.querySelector('.autoAmount') as HTMLInputElement;
    fireEvent.click(formNode);
    expect(container).toMatchSnapshot();
  });

  it('should render currency block if currency is provided', () => {
    const currency = 'HRN';
    const label = 'TestLabel';
    const { getByTestId } = render(
      <AmountInputField currency={currency} label={label} name="" />
    );

    const currencyComponent = getByTestId('currency');

    expect(currencyComponent).toBeInTheDocument();
  });

  it('should not render currency block if currency is not provided', () => {
    const label = 'TestLabel';
    const { queryByTestId } = render(
      <AmountInputField label={label} name="" />
    );

    const currencyComponent = queryByTestId('currency');

    expect(currencyComponent).not.toBeInTheDocument();
  });

  it('should render custom currency component if currencyComponent and currency are provided', () => {
    const currency = 'HRN';
    const label = 'TestLabel';
    const CurrencyComponent = ({ ...props }) => (
      <div data-testid="custom-currency-component" {...props} />
    );
    const { getByTestId } = render(
      <AmountInputField
        currency={currency}
        currencyComponent={CurrencyComponent}
        label={label}
        name=""
      />
    );

    const currencyComponent = getByTestId('custom-currency-component');

    expect(currencyComponent).toBeInTheDocument();
  });

  it('should render custom currency component if currencyComponent is provided and currency is not defined', () => {
    const currency = undefined;
    const label = 'TestLabel';
    const CurrencyComponent = ({ ...props }) => (
      <div data-testid="custom-currency-component" {...props} />
    );
    const { getByTestId } = render(
      <AmountInputField
        currency={currency}
        currencyComponent={CurrencyComponent}
        label={label}
        name=""
      />
    );

    const currencyComponent = getByTestId('custom-currency-component');

    expect(currencyComponent).toBeInTheDocument();
  });

  it('renders input with inputMode="decimal" when withCents is true', () => {
    const { container } = render(
      <AmountInputField
        withCents={true}
        disableChangeValueByScroll={true}
        name=""
      />
    );
    const input = container.querySelector('input');
    expect(input).toHaveAttribute('inputMode', 'decimal');
  });

  it('renders input with inputMode="decimal" when withCents is true', () => {
    const { container } = render(
      <AmountInputField
        withCents={true}
        disableChangeValueByScroll={true}
        name=""
      />
    );
    const input = container.querySelector('input');
    expect(input).toHaveAttribute('inputMode', 'decimal');
  });

  it('calls makeHandleChange with provided formatRules when formatRules is passed', () => {
    const formatRules = {
      allowNull: true
    };

    render(<AmountInputField formatRules={{ allowNull: true }} name="" />);

    expect(mockMakeHandleChange).toHaveBeenCalledWith(
      expect.objectContaining({
        formatRules
      })
    );
  });
});
