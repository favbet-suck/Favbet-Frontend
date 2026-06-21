import { render } from '@testing-library/react';
import NameFieldInput from './index';
import { isMiddleName } from './utils';

jest.mock('./utils', () => ({
  isMiddleName: jest.fn()
}));

jest.mock('../NameFieldInput', () => ({
  __esModule: true,
  default: ({ ...props }) => <input {...props} />
}));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data: string) => data)
  }))
}));

const mockIsMiddleName = isMiddleName as jest.Mock;

describe('forms/src/components/NameFieldInput', () => {
  it('should render without props', () => {
    mockIsMiddleName.mockReturnValue(true);
    const { container } = render(<NameFieldInput name="" />);
    expect(mockIsMiddleName).toHaveBeenCalledTimes(1);
    expect(container).toMatchSnapshot();
  });

  it('should render with some props', () => {
    mockIsMiddleName.mockReturnValue(false);
    const { container } = render(<NameFieldInput name="test" />);
    expect(container).toMatchSnapshot();
  });
});
