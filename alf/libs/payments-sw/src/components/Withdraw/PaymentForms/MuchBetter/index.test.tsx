import { render } from '@testing-library/react';
import { PAYMENT_TYPES } from '../../../../constants';
import { useTokens } from '../../../../hooks';
import { MockedComponentProps } from '../../../../types/mockedComponentProps';
import { MuchBetterWithdrawForm } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: () => ({
    payments: {
      isWithdrawalWithCentsAllowed: false
    }
  })
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest.fn().mockImplementation(() => {
    return <button data-testid="btn">Submit</button>;
  }),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    isFetchingCards: false
  })
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({ children, ...props }: MockedComponentProps) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue({
    activeServiceId: 10050,
    userTokens: [{ name: '123456789', paymentToken: 'token' }]
  }),
  STORE_PROPS: { USER_TOKENS: 'userTokens' },
  useGetPaymentService: jest.fn().mockReturnValue({
    name: 'MuchBetter',
    default: 0,
    currency: 'EUR',
    limits: {
      max: 3000,
      min: 10
    }
  })
}));

jest.mock('../constants', () => ({
  paymentSystemsComponentsMap: {},
  paymentSystemsMethodsType: {}
}));

describe('MuchBetterWithdrawForm', () => {
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;
  const onWithdraw = jest.fn();

  it('should call useTokens to fetch actual tokens', () => {
    render(
      <MuchBetterWithdrawForm
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
        onWithdraw={onWithdraw}
        resultData={null}
      />
    );

    expect(useTokens).toHaveBeenCalledWith(PAYMENT_TYPES.WITHDRAW);
  });
});
