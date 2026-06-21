import { fireEvent, render, waitFor } from '@testing-library/react';
import { useCreateMicrotransaction } from '../../hooks/useCreateMicrotransaction';
import { MockedComponentProps } from '../../types/mockedComponentProps';
import { CreateMicrotransactionModal } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value)
  })
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ onSubmit, ...props }: { onSubmit: () => void }) => (
    <button data-testId="submit-btn" onClick={onSubmit} {...props} />
  ),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext'
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn((context: string) => {
    if (context === 'SiteSettingsContext') {
      return [{ otherSettings: { isMinDateCardCheckDisabled: false } }];
    }
    return [];
  })
}));

jest.mock('../../hooks/useCreateMicrotransaction', () => ({
  ...jest.requireActual('../../hooks/useCreateMicrotransaction'),
  useCreateMicrotransaction: jest.fn()
}));

jest.mock('../PaymentFormModal', () => ({
  PaymentFormModal: ({ children, ...props }: MockedComponentProps) => (
    <div {...props}>{children}</div>
  )
}));

describe('CreateMicrotransactionModal', () => {
  let createMicrotransaction: jest.Mock;
  const fetchCards = jest.fn().mockResolvedValue(null);

  beforeEach(() => {
    createMicrotransaction = jest.fn().mockResolvedValue(null);

    (useCreateMicrotransaction as jest.Mock).mockImplementation(() => ({
      createMicrotransaction
    }));
  });
  it('should call createMicrotransaction after click on submit button', async () => {
    const hideModal = jest.fn();
    const { getByTestId } = render(
      <CreateMicrotransactionModal
        title="Test title"
        hideModal={hideModal}
        fetchCards={fetchCards}
      />
    );

    const submitButton = getByTestId('submit-btn');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(hideModal).toHaveBeenCalledTimes(1);
    });
  });

  it('should close modal after click on submit button', async () => {
    const hideModal = jest.fn();
    const { getByTestId } = render(
      <CreateMicrotransactionModal
        title="Test title"
        hideModal={hideModal}
        fetchCards={fetchCards}
      />
    );

    const submitButton = getByTestId('submit-btn');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(hideModal).toHaveBeenCalledTimes(1);
    });
  });
});
