import { fireEvent, render } from '@testing-library/react';
import { PaymentFormWrapperProps } from '../../../../common/PaymentFormWrapper';
import { OnSubmitData, PraxisDepositForm } from './index';

jest.mock('@namespace/themes', () => ({
  ...jest.requireActual('@namespace/themes'),
  useColorScheme: jest.fn().mockReturnValue({
    colorScheme: { selectedColorMode: 'light' }
  })
}));

jest.mock('@namespace/bonuses', () => ({
  BonusSlider: () => <div>Bonus slider</div>
}));

jest.mock('../../../../store', () => ({
  STORE_PROPS: {
    USER_TOKENS: 'USER_TOKENS'
  },
  useGetPaymentService: jest.fn().mockReturnValue({
    preset: [],
    currency: 'USD',
    hasBonus: false,
    limits: {
      min: 10,
      max: 100
    }
  })
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: false,
    getConvertedAmount: jest.fn().mockReturnValue(['1.50'])
  })
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({ children, ...props }: PaymentFormWrapperProps) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../../../hooks', () => ({
  useInitialDepositAmount: jest.fn().mockReturnValue(100)
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest.fn().mockImplementation(({ onSubmit }) => {
    const mockSubmitData: OnSubmitData = {
      amount: '10'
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

describe('PraxisDepositForm', () => {
  const onDeposit = jest.fn();
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;

  it('should call onDeposit after click on submit button', () => {
    const { getByTestId } = render(
      <PraxisDepositForm
        onDeposit={onDeposit}
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
      />
    );

    const submitButton = getByTestId('submit-button');
    fireEvent.click(submitButton);

    expect(onDeposit).toHaveBeenCalledWith({
      amount: '10'
    });
  });
});
