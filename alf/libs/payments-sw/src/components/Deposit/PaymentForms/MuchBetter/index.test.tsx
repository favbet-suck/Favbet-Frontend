import { fireEvent, render, waitFor } from '@testing-library/react';
import { FormBuilder } from '@namespace/forms';
import { PaymentFormWrapperProps } from '../../../../common/PaymentFormWrapper';
import { MuchBetterDepositForm, OnSubmitData } from './index';

jest.mock('@namespace/user', () => ({}));

jest.mock('@namespace/bonuses', () => ({
  BonusSlider: () => <div>Bonus slider</div>
}));

jest.mock('@namespace/common', () => ({
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: false,
    getConvertedAmount: jest.fn().mockReturnValue(['1.50'])
  }),
  useReferenceState: jest.fn()
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest.fn().mockImplementation(({ onSubmit }) => {
    const mockSubmitData: OnSubmitData = {
      amount: '10',
      token: {
        number: '123',
        isoCode: '456'
      },
      selectedToken: 'mock selected token'
    };
    return (
      <button
        data-testid="submit-button"
        onClick={() => onSubmit(mockSubmitData, 'mockedMethods')}
      >
        Submit
      </button>
    );
  }),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({ children, ...props }: PaymentFormWrapperProps) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../../../common/PaymentFormTypeRadio', () => ({
  PaymentFormTypeRadio: ({
    setFormView,
    ...props
  }: {
    setFormView: (arg: string) => void;
  }) => <button onClick={() => setFormView('secondary')} {...props} />
}));

let mockOnAddToken: jest.Mock;
jest.mock('../../../../hooks', () => {
  mockOnAddToken = jest.fn().mockResolvedValue({
    paymentToken: 'new token'
  });

  return {
    useTokens: jest.fn().mockReturnValue({
      isFetchingCards: false,
      onAddToken: mockOnAddToken
    }),
    useInitialDepositAmount: jest.fn().mockReturnValue(100)
  };
});

describe('MuchBetterDepositForm', () => {
  const onDeposit = jest.fn();
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;

  it('should call onDeposit after click on submit button', () => {
    const { getByTestId } = render(
      <MuchBetterDepositForm
        onDeposit={onDeposit}
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
      />
    );

    const submitButton = getByTestId('submit-button');
    fireEvent.click(submitButton);

    expect(onDeposit).toHaveBeenCalledWith(
      {
        amount: '10',
        paymentToken: 'mock selected token'
      },
      'balance.deposit.form.success'
    );
  });

  it('should onAddToken when tokenValue is not defined', async () => {
    (FormBuilder as jest.Mock).mockImplementationOnce(({ onSubmit }) => {
      const mockSubmitData: OnSubmitData = {
        amount: '10',
        token: {
          number: '123',
          isoCode: '456'
        }
      };
      return (
        <button
          data-testid="submit-button"
          onClick={() => onSubmit(mockSubmitData, 'mockedMethods')}
        >
          Submit
        </button>
      );
    });

    const { getByTestId } = render(
      <MuchBetterDepositForm
        onDeposit={onDeposit}
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
      />
    );

    const submitButton = getByTestId('submit-button');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnAddToken).toHaveBeenCalledTimes(1);
    });
  });
});
