import { useContext } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import AddDetailsForm from './index';

type FormBuilderProps = {
  onSubmit?: () => void;
} & Record<string, unknown>;

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value)
  })
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ onSubmit, ...props }: FormBuilderProps) => (
    <button data-testId="submit-btn" onClick={onSubmit} {...props} />
  ),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../../../constants/formComponents', () => ({
  PAYMENT_SYSTEMS_COMPONENTS_MAP: {}
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: {} as React.Context<unknown>,
  useOtherSettings: jest.fn().mockReturnValue({})
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

const useContextMock = jest.mocked(useContext);

describe('@payments-sw/src/components/Deposit/PaymentForms/BC/components/AddDetailsForm', () => {
  beforeEach(() => {
    useContextMock.mockImplementation((context) => {
      if (context === SiteSettingsContext) {
        return [{ otherSettings: {} }];
      }
      return [];
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render AddDetailsForm', () => {
    const { container } = render(
      <AddDetailsForm
        isCreatingTransaction={false}
        defaultValues={{ amount: 0, cardMask: '' }}
        handleSubmit={jest.fn()}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should call handleSubmit callback', () => {
    const handleSubmitMock = jest.fn();
    const { getByTestId } = render(
      <AddDetailsForm
        handleSubmit={handleSubmitMock}
        isCreatingTransaction={false}
        defaultValues={{ amount: 0, cardMask: '' }}
      />
    );
    const targetNode = getByTestId('submit-btn');
    fireEvent.click(targetNode);

    expect(handleSubmitMock).toHaveBeenCalled();
  });

  it('should call hideModal callback', () => {
    const hideModalMock = jest.fn();
    const handleSubmitMock = jest.fn();
    const { getByTestId } = render(
      <AddDetailsForm
        hideModal={hideModalMock}
        handleSubmit={handleSubmitMock}
        isCreatingTransaction={false}
        defaultValues={{ amount: 0, cardMask: '' }}
      />
    );
    const targetNode = getByTestId('submit-btn');
    fireEvent.click(targetNode);

    expect(hideModalMock).toHaveBeenCalled();
  });
});
