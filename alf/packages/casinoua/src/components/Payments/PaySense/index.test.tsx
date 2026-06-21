import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { usePaySense } from '@namespace/payments-sw';
import { PaySenseDepositForm } from './index';

jest.mock('@namespace/payments-sw', () => ({
  usePaySense: jest.fn(),
  PaymentFormWrapper: ({ children, ...props }: { children: ReactNode }) => (
    <div data-testid="payment-form-wrapper" {...props}>
      {children}
    </div>
  ),
  useGetServiceProperties: jest.fn(() => ({ amount: '1000' }))
}));

jest.mock('@namespace/i18n', () => {
  const f = {
    toFormat: jest.fn(),
    getFormats: jest.fn(() => ({
      BETS_HISTORY_DATE: 'dd.MM.yyyy | HH:mm',
      BETS_HISTORY_TIME: ''
    }))
  };

  return {
    useI18n: jest.fn().mockReturnValue({
      f,
      t: jest.fn((value) => value),
      c: { formatCurrencySymbol: jest.fn() }
    })
  };
});

jest.mock('../../../hooks/useGetIsUserSelfExcluded', () => ({
  useGetIsUserSelfExcluded: jest.fn(() => ({
    isUserSelfExcluded: false,
    isLoading: false
  }))
}));

jest.mock('../hooks/useIsMandatoryLimit', () => ({
  __esModule: true,
  default: jest.fn(() => false)
}));

jest.mock('../hooks/useIsShouldVerifyBeforeLimitFlow', () => ({
  __esModule: true,
  default: jest.fn(() => false)
}));

jest.mock('./components/PaySenseModal', () => ({
  PaySenseModal: (props: object) => (
    <div data-testid="paysense-modal" {...props} />
  )
}));

jest.mock('@namespace/bonuses', () => ({
  BonusSlider: (props: object) => <div data-testid="bonus-slider" {...props} />
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ onSubmit }: { onSubmit: () => void }) => (
    <form data-testid="form-builder" onSubmit={onSubmit}>
      <input data-testid="amount-input-field" />
      <div data-testid="bonus-slider" />
      <button data-testid="submit-button" />
    </form>
  ),
  AmountInputField: (props: object) => (
    <input data-testid="amount-input-field" {...props} />
  ),
  SubmitButton: ({ ...props }: { formProps: { isLoading: boolean } }) => (
    <button data-testid="submit-button" {...props} />
  ),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {
    REQUIRED: 'REQUIRED',
    AMOUNT: 'AMOUNT',
    MIN_VALIDATOR: 'MIN_VALIDATOR',
    MAX_VALIDATOR: 'MAX_VALIDATOR'
  }
}));

describe('PaySenseDepositForm', () => {
  const onDeposit = jest.fn();
  const defaultProps = {
    onDeposit,
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true
  };

  const defaultHookValues = {
    currencySymbol: '$',
    defaultValues: { amount: '' },
    hasBonus: true,
    isModalOpen: false,
    maxDeposit: 1000,
    minDeposit: 10,
    paymentServiceMessage: null,
    preset: [100, 200, 300],
    qrCodeImage: 'test-qr-code',
    redirectUrl: 'test-redirect-url',
    hideModal: jest.fn(),
    onSubmit: jest.fn((e) => e.preventDefault())
  };

  beforeEach(() => {
    (usePaySense as jest.Mock).mockReturnValue(defaultHookValues);
  });

  it('should render PaymentFormWrapper', () => {
    const { getByTestId } = render(<PaySenseDepositForm {...defaultProps} />);

    const paymentFormWrapper = getByTestId('payment-form-wrapper');

    expect(paymentFormWrapper).toBeInTheDocument();
  });

  it('should render FormBuilder', () => {
    const { getByTestId } = render(<PaySenseDepositForm {...defaultProps} />);

    const formBuilder = getByTestId('form-builder');

    expect(formBuilder).toBeInTheDocument();
  });

  it('should render AmountInputField', () => {
    const { getByTestId } = render(<PaySenseDepositForm {...defaultProps} />);

    const amountInputField = getByTestId('amount-input-field');

    expect(amountInputField).toBeInTheDocument();
  });

  it('should render BonusSlider', () => {
    const { getByTestId } = render(<PaySenseDepositForm {...defaultProps} />);

    const bonusSlider = getByTestId('bonus-slider');

    expect(bonusSlider).toBeInTheDocument();
  });

  it('should render SubmitButton', () => {
    const { getByTestId } = render(<PaySenseDepositForm {...defaultProps} />);

    const submitButton = getByTestId('submit-button');

    expect(submitButton).toBeInTheDocument();
  });

  it('should not render PaySenseModal when isModalOpen is false', () => {
    const { queryByTestId } = render(<PaySenseDepositForm {...defaultProps} />);

    const modal = queryByTestId('paysense-modal');

    expect(modal).not.toBeInTheDocument();
  });

  it('should render PaySenseModal when isModalOpen is true', () => {
    (usePaySense as jest.Mock).mockReturnValue({
      ...defaultHookValues,
      isModalOpen: true
    });

    const { getByTestId } = render(<PaySenseDepositForm {...defaultProps} />);

    const modal = getByTestId('paysense-modal');

    expect(modal).toBeInTheDocument();
  });

  it('should call onSubmit when form is submitted', () => {
    const { getByTestId } = render(<PaySenseDepositForm {...defaultProps} />);

    const formBuilder = getByTestId('form-builder');
    fireEvent.submit(formBuilder);

    expect(defaultHookValues.onSubmit).toHaveBeenCalled();
  });
});
