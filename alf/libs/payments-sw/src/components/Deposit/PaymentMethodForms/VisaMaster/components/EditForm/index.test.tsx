import { useContext } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import EditForm from './index';

type FormBuilderProps = {
  onSubmit?: () => void;
} & Record<string, unknown>;

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value)
  })
}));

jest.mock('../../../../PaymentForms/BC/constants', () => ({
  CARD_HOLDER_NAME_FORM_COMPONENT: jest.fn().mockReturnValue({})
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
  SiteSettingsContext: {} as React.Context<unknown>
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

const useContextMock = jest.mocked(useContext);

describe('@payments-sw/src/components/Deposit/PaymentForms/BC/components/EditForm', () => {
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

  it('should render DeleteForm', () => {
    const { container } = render(
      <EditForm
        isCreatingTransaction={false}
        defaultValues={{
          description: '',
          cardMask: '',
          expiryDate: null
        }}
        handleSubmit={jest.fn()}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should call handleSubmit and hideModal callbacks', () => {
    const handleSubmitMock = jest.fn();
    const hideModalMock = jest.fn();
    const { getByTestId } = render(
      <EditForm
        hideModal={hideModalMock}
        handleSubmit={handleSubmitMock}
        isCreatingTransaction={false}
        defaultValues={{
          description: '',
          cardMask: '',
          expiryDate: null
        }}
      />
    );
    const targetNode = getByTestId('submit-btn');
    fireEvent.click(targetNode);

    expect(handleSubmitMock).toHaveBeenCalled();
    expect(hideModalMock).toHaveBeenCalled();
  });
});
