import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { AdvCashDepositForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: () => void;
};

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ onSubmit, ...props }: MockComponentProps) => (
    <button data-testId="btn" onClick={onSubmit} {...props} />
  ),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('@namespace/bonuses', () => ({
  BonusSlider: () => <div>Bonus slider</div>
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
      currency: 'USD'
    })
  })
}));

jest.mock('../../../../hooks', () => ({
  useInitialDepositAmount: jest.fn().mockReturnValue(100)
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/AdvCash', () => {
  const onDepositMock = jest.fn();
  const defaultProps = {
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true,
    onDeposit: onDepositMock
  };

  it('AdvCashForm renders', () => {
    const { container } = render(<AdvCashDepositForm {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });

  it('should call onDeposit callback', () => {
    const { getByTestId } = render(<AdvCashDepositForm {...defaultProps} />);
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onDepositMock).toHaveBeenCalled();
  });
});
