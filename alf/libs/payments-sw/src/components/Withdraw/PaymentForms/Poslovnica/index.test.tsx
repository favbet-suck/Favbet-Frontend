import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { PoslovnicaWithdrawForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: (data: Record<string, unknown>) => void;
};

jest.mock('../constants', () => ({
  paymentSystemsComponentsMap: {},
  PAYMENT_SYSTEMS_COMPONENTS_MAP: {}
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('./InfoMsg', () => ({
  InfoMsg: () => null
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn(),
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: true,
    getConvertedAmount: jest.fn().mockReturnValue({
      amounts: '10',
      currency: 'HRK'
    })
  })
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest
    .fn()
    .mockImplementation(({ onSubmit }: MockComponentProps) => {
      const mockSubmitData = {
        amount: 10,
        password: 111,
        frontCashDesk: 1,
        cityId: 1
      };
      return (
        <button data-testid="btn" onClick={() => onSubmit?.(mockSubmitData)}>
          Submit
        </button>
      );
    }),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    onAddToken: jest.fn(),
    isFetchingCards: false
  })
}));

jest.mock('../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({
    currency: 'HRK',
    limits: {}
  })
}));

jest.mock('@namespace/user', () => ({}));

describe('@payments-sw/src/components/Withdraw/PaymentForms/Poslovnica', () => {
  it('should render form', () => {
    const { container } = render(
      <PoslovnicaWithdrawForm
        onWithdraw={jest.fn()}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={false}
        resultData={null}
      />
    );

    expect(container).toMatchSnapshot();
  });

  it('should call onWithdraw callback', () => {
    const onWithdraw = jest.fn();
    const { getByTestId } = render(
      <PoslovnicaWithdrawForm
        onWithdraw={onWithdraw}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={false}
        resultData={null}
      />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onWithdraw).toHaveBeenCalled();
  });
});
