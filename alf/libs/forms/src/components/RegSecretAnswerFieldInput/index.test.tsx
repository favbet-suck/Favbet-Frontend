import { render } from '@testing-library/react';
import RegSecretAnswerField from './index';

jest.mock('../../common/InputField', () => ({
  __esModule: true,
  default: ({ ...props }) => <input {...props} />
}));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data) => data)
  }))
}));

describe('forms/src/components/RegSecretAnswerField', () => {
  it('should render correctly', () => {
    const { container } = render(<RegSecretAnswerField name="" />);
    expect(container).toMatchSnapshot();
  });
});
