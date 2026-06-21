import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { PaymentIqDepositForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: () => void;
};

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({ children, ...props }: MockComponentProps) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/bonuses', () => ({
  BonusSlider: () => <div>Bonus slider</div>
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ onSubmit, ...props }: MockComponentProps) => (
    <button data-testId="btn" onClick={onSubmit} {...props} />
  ),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({
    currency: 'USD'
  })
}));

jest.mock('@namespace/common', () => ({
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: true,
    getConvertedAmount: jest.fn().mockReturnValue({
      amounts: '10',
      currency: 'EUR'
    })
  })
}));

jest.mock('../../../../hooks', () => ({
  useInitialDepositAmount: jest.fn().mockReturnValue(100)
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/PaymentIq', () => {
  const defaultProps = {
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true,
    onDeposit: jest.fn()
  };

  it('PaymentIqDepositForm renders', () => {
    const { container } = render(<PaymentIqDepositForm {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });

  it('should call onDeposit callback', () => {
    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <PaymentIqDepositForm
        onDeposit={onDepositMock}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={true}
      />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onDepositMock).toHaveBeenCalled();
  });
});
