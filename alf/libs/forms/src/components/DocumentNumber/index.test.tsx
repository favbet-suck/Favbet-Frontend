import { fireEvent, render } from '@testing-library/react';
import DocumentNumber from './index';

jest.mock('../../common/InputField', () => {
  const Input = ({ ...props }) => {
    const { rules = { validate: () => {} } } = props;
    const validateCallback = (e: React.ChangeEvent<HTMLInputElement>) =>
      rules?.validate(e?.currentTarget?.value);
    return (
      <input
        {...props}
        className="documentNumber"
        onChange={validateCallback}
      />
    );
  };
  return {
    __esModule: true,
    default: jest.fn((props) => <Input {...props} />)
  };
});

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn(() => ({
    watch: jest.fn((data) => data),
    getValues: jest.fn().mockReturnValue({ documentType: 1 })
  }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({ t: jest.fn((value) => value) }))
}));

jest.mock('./documentsVerificationMap', () => ({
  getDocumentsValidation: jest.fn(() => ({ regex: /w+/g, message: '' }))
}));

describe('forms/src/components/DocumentNumber', () => {
  it('should call onChange handler', () => {
    const { container } = render(
      <DocumentNumber
        name="test"
        dependentName="test"
        rules={{}}
        controlProps={{}}
      />
    );
    const inputNode = container.querySelector(
      '.documentNumber'
    ) as HTMLInputElement;
    fireEvent.change(inputNode, { target: { value: 't' } });
    expect(container).toMatchSnapshot();
  });
});
