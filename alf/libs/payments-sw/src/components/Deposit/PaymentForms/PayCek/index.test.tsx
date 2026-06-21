import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { PayCekDepositForm } from './index';

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({
    currency: 'HRK'
  })
}));

jest.mock('@namespace/bonuses', () => ({
  BonusSlider: () => <div>Bonus slider</div>
}));

jest.mock('@namespace/common', () => ({
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: true,
    getConvertedAmount: jest.fn().mockReturnValue({
      amounts: '10',
      currency: 'HRK'
    })
  })
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: (props: Record<string, unknown>) =>
    global.mockComponent('FormBuilder')(props),
  FORM_COMPONENTS_TYPES: {
    AMOUNT_INPUT_FIELD: 'AMOUNT_INPUT_FIELD'
  },
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../hooks', () => ({
  useInitialDepositAmount: jest.fn().mockReturnValue(100)
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/PayCek', () => {
  const defaultProps = {
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true,
    onDeposit: jest.fn()
  };
  it('should render form', () => {
    const { container } = render(<PayCekDepositForm {...defaultProps} />);

    expect(container).toMatchSnapshot();
  });
});
