import { render } from '@testing-library/react';
import { CardHolderNameField } from './index';

jest.mock('@namespace/forms', () => ({
  InputField: jest.fn(() => <input data-testid="input-field" />)
}));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn().mockReturnValue({
    trigger: jest.fn()
  })
}));

describe('CardHolderNameField Component', () => {
  const defaultProps = {
    name: 'cardHolderName',
    shouldValidateOnOpen: true
  };

  it('renders the InputField component with correct props', () => {
    const { getByTestId } = render(<CardHolderNameField {...defaultProps} />);

    const inputField = getByTestId('input-field');

    expect(inputField).toBeInTheDocument();
  });
});
