import { fireEvent, render, waitFor } from '@testing-library/react';
import { FormBuilder } from '@namespace/forms';
import { PaymentFormWrapperProps } from '../../../../common/PaymentFormWrapper';
import { EcoPayzDepositForm, OnSubmitData } from './index';

jest.mock('@namespace/pankeeper', () => ({
  PanKeeperForm: () => null
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn()
  }),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/games', () => ({
  bonusesActions: {
    FETCH_WAGER_BONUSES: jest.fn()
  }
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
  }) => (
    <button
      data-testid="type-switcher"
      onClick={() => setFormView('secondary')}
      {...props}
    />
  )
}));

jest.mock('../../../../store', () => ({
  STORE_PROPS: {
    USER_TOKENS: 'USER_TOKENS'
  },
  useGetPaymentService: jest.fn().mockReturnValue({
    preset: [],
    currency: 'USD',
    token: {
      required: true,
      type: 'email'
    },
    hasBonus: false,
    limits: {
      min: 10,
      max: 100
    }
  }),
  paymentsActions: {
    DEPOSIT: jest.fn()
  },
  usePaymentsStore: jest.fn().mockReturnValue([
    { name: 'first token', paymentToken: '1' },
    { name: 'second token', paymentToken: '2' }
  ])
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest.fn().mockImplementation(({ onSubmit }) => {
    const mockSubmitData: OnSubmitData = {
      selectedToken: 'mock-selected-token',
      amount: '10',
      token: 'mock-token'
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

describe('EcoPayzDepositForm', () => {
  const onDeposit = jest.fn();
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;

  it('should call onDeposit after click on submit button', () => {
    const { getByTestId } = render(
      <EcoPayzDepositForm
        onDeposit={onDeposit}
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
      />
    );

    const submitButton = getByTestId('submit-button');
    fireEvent.click(submitButton);

    expect(onDeposit).toHaveBeenCalledWith({
      amount: '10',
      paymentToken: 'mock-selected-token'
    });
  });

  it('should onAddToken when tokenValue is not defined', async () => {
    (FormBuilder as jest.Mock).mockImplementationOnce(({ onSubmit }) => {
      const mockSubmitData: OnSubmitData = {
        amount: '10',
        token: '1'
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
      <EcoPayzDepositForm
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
