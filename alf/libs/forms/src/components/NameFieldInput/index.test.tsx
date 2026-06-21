import { fireEvent, render } from '@testing-library/react';
import NameFieldInput from './index';

const mockValidate = jest.fn();

jest.mock('@alf/validators', () => ({
  fioValidator: jest.fn(() => ({ validate: mockValidate })),
  createAsyncValidator: jest.fn((fn) => fn)
}));

jest.mock('@namespace/user/src/store', () => ({
  useUserStore: jest.fn(() => 1)
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{ countryId: 1 }])
}));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data) => data),
    trigger: jest.fn(() => Promise.resolve(true)),
    getValues: jest.fn(() => ({ test: 'test', fake: 'fake' }))
  }))
}));

jest.mock('../../common/InputField', () => {
  const Input = ({ ...props }) => {
    const { rules = { validate: () => {} } } = props;
    const validateCallback = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e?.currentTarget?.value;
      rules?.validate((fn: (val: string) => void) => fn(value));
    };
    return (
      <input {...props} className="nameField" onChange={validateCallback} />
    );
  };
  return {
    __esModule: true,
    default: jest.fn((props) => <Input {...props} />)
  };
});

describe('forms/src/components/NameFieldInput', () => {
  it('should call "validate" on value change', async () => {
    const { container } = render(<NameFieldInput name="test" />);
    const inputNode = container.querySelector('.nameField') as HTMLInputElement;

    fireEvent.change(inputNode, { target: { value: 'test' } });

    expect(mockValidate).toHaveBeenCalledTimes(1);
  });

  it('should render without props', async () => {
    const { container } = render(<NameFieldInput name="" />);
    expect(container).toMatchSnapshot();
  });
});
