import { useFormContext } from 'react-hook-form';
import { fireEvent, render } from '@testing-library/react';
import RepeatPasswordField from './index';

jest.mock('@alf/validators', () => ({
  compareValidator: jest.fn((fn) => ({ compareValidator: fn }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{ countryId: 1 }])
}));

jest.mock('@namespace/user', () => ({
  checkFIO: jest.fn(() => Promise.resolve(true))
}));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn()
}));

const mockUseFormContext = useFormContext as jest.Mock;
jest.mock('../../common/InputField', () => {
  const Input = (props: {
    rules?: {
      compareValidator?: (
        callback: (validateFn: (value: string) => void) => void
      ) => void;
    };
  }) => {
    const { rules } = props;
    const validateCallback = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e?.currentTarget?.value;
      if (rules?.compareValidator) {
        rules.compareValidator((validateFn) => validateFn(value));
      }
    };
    return (
      <input
        {...props}
        className="repeatPasswordField"
        onChange={validateCallback}
      />
    );
  };
  return {
    __esModule: true,
    default: jest.fn((props) => <Input {...props} />)
  };
});

describe('forms/src/components/RepeatPasswordField', () => {
  beforeEach(() => {
    mockUseFormContext.mockReturnValue({
      watch: jest.fn((data) => data)
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render with name=test', async () => {
    const { container } = render(<RepeatPasswordField name="test" />);
    const inputNode = container.querySelector(
      '.repeatPasswordField'
    ) as HTMLInputElement;
    fireEvent.change(inputNode, { target: { value: 'test' } });
    expect(container).toMatchSnapshot();
  });
});
