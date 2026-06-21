import { render } from '@testing-library/react';
import { useVerificationForm } from './hooks/useVerificationForm';
import { VerificationForm } from './index';

jest.mock('@namespace/forms', () => ({
  FORM_COMPONENTS_TYPES: {},
  FormBuilder: ({ children, ...props }) => (
    <div data-testid="FormBuilder" {...props}>
      {children}
    </div>
  ),
  RadioGroup: () => <div data-testid="radio-group" />,
  SubmitButton: () => <button data-testid="submit-button" />
}));

jest.mock('./hooks/useVerificationForm', () => ({
  useVerificationForm: jest.fn()
}));

describe('VerificationForm', () => {
  it('should not render FormBuilder if filteredRadioGroupElements is empty', () => {
    useVerificationForm.mockImplementation(() => ({
      isFetching: false,
      filteredRadioGroupElements: [],
      onSubmit: jest.fn()
    }));

    const { queryByTestId } = render(<VerificationForm />);
    const formBuilderComponent = queryByTestId('FormBuilder');

    expect(formBuilderComponent).not.toBeInTheDocument();
  });

  it('should render FormBuilder if filteredRadioGroupElements is not empty', () => {
    useVerificationForm.mockImplementation(() => ({
      isFetching: false,
      filteredRadioGroupElements: [
        {
          value: 'diia',
          label: 'diia'
        }
      ],
      onSubmit: jest.fn()
    }));

    const { getByTestId } = render(<VerificationForm />);
    const formBuilderComponent = getByTestId('FormBuilder');

    expect(formBuilderComponent).toBeInTheDocument();
  });
});
