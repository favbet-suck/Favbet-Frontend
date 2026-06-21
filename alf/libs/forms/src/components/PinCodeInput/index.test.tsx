import { fireEvent, render } from '@testing-library/react';
import PinCodeInput from './index';
import { getPinType, isPinCode } from './utils';

jest.mock('./hooks/usePinParsingFlow', () => ({
  usePinParsingFlow: jest.fn(() => ({
    parser: jest.fn()
  }))
}));

jest.mock('../../common/InputField', () => {
  const Input = ({ ...props }) => {
    const { rules = { validate: () => {} } } = props as {
      rules?: { validate: (fn: unknown) => void };
    };
    const validateCallback = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e?.currentTarget?.value;
      rules?.validate((fn: (v: string) => void) => fn(value));
    };
    return (
      <input {...{ props }} className="nameField" onChange={validateCallback} />
    );
  };
  return {
    __esModule: true,
    default: jest.fn(({ ...props }) => <Input {...props} />)
  };
});

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data: string) => data),
    setValue: jest.fn(),
    register: jest.fn()
  }))
}));

const mockValidate = jest.fn();

jest.mock('@alf/validators', () => ({
  createAsyncValidator: jest.fn(() => ({
    validate: (caller: (fn: jest.Mock) => void) => caller(mockValidate)
  }))
}));

jest.mock('./utils', () => ({
  getPinType: jest.fn(),
  isPinCode: jest.fn(),
  complexValidator: jest.fn(() => ({ validate: mockValidate }))
}));

describe('forms/src/components/PinCodeInput', () => {
  it('should call "validate" on input value changing', () => {
    (isPinCode as jest.Mock).mockReturnValue(true);
    const { container } = render(<PinCodeInput name="pin" />);
    const inputNode = container.querySelector('.nameField') as HTMLInputElement;

    fireEvent.change(inputNode, { target: { value: 'test' } });

    expect(mockValidate).toHaveBeenCalledTimes(1);
  });

  it('should call getPinType', () => {
    (isPinCode as jest.Mock).mockReturnValue(true);
    const { container } = render(<PinCodeInput name="pin" />);
    const inputNode = container.querySelector('.nameField') as HTMLInputElement;

    fireEvent.change(inputNode, { target: { value: 'test' } });

    expect(getPinType).toHaveBeenCalledTimes(1);
  });

  it('should call isPinCode', () => {
    (isPinCode as jest.Mock).mockReturnValue(true);
    const { container } = render(<PinCodeInput name="pin" />);
    const inputNode = container.querySelector('.nameField') as HTMLInputElement;

    fireEvent.change(inputNode, { target: { value: 'test' } });

    expect(isPinCode).toHaveBeenCalledTimes(1);
  });

  it('should render correctly', () => {
    (isPinCode as jest.Mock).mockReturnValue(false);
    const { container } = render(<PinCodeInput name="pin" />);
    expect(container).toMatchSnapshot();
  });
});
