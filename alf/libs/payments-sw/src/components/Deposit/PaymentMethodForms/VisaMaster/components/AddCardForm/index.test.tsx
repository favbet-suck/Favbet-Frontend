import { useContext } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import AddCardForm from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value)
  })
}));

jest.mock('../../../../PaymentForms/BC/constants', () => ({
  CARD_HOLDER_NAME_FORM_COMPONENT: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ onSubmit, ...props }: { onSubmit?: () => void }) => (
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

describe('@payments-sw/src/components/Deposit/PaymentForms/BC/components/AddCardForm', () => {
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

  it('should render AddCardForm', () => {
    const { container } = render(
      <AddCardForm
        isCreatingTransaction={false}
        defaultValues={{ amount: 0 }}
        handleSubmit={jest.fn()}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should call handleSubmit callback', () => {
    const handleSubmitMock = jest.fn();
    const { getByTestId } = render(
      <AddCardForm
        handleSubmit={handleSubmitMock}
        isCreatingTransaction={false}
        defaultValues={{ amount: 0 }}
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
      <AddCardForm
        hideModal={hideModalMock}
        handleSubmit={handleSubmitMock}
        isCreatingTransaction={false}
        defaultValues={{ amount: 0 }}
      />
    );
    const targetNode = getByTestId('submit-btn');
    fireEvent.click(targetNode);

    expect(hideModalMock).toHaveBeenCalled();
  });
});
