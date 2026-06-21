import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { EpayWithdrawForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: (data: Record<string, unknown>) => void;
};

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    payments: {}
  })
}));

jest.mock('../../../../common/Tax', () => ({
  Tax: (props: Record<string, unknown>) => global.mockComponent('Tax')(props)
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest
    .fn()
    .mockImplementation(({ onSubmit }: MockComponentProps) => {
      const mockSubmitData = {
        selectedCard: { value: 'test-token' },
        amount: 10
      };
      return (
        <button data-testid="btn" onClick={() => onSubmit?.(mockSubmitData)}>
          Submit
        </button>
      );
    }),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {},
  CUSTOM_MSG_ERRORS_TYPES: {}
}));

jest.mock('../constants', () => ({
  paymentSystemsComponentsMap: {},
  paymentSystemsMethodsType: {}
}));

jest.mock('../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    onAddToken: jest.fn(),
    isFetchingCards: false
  })
}));

jest.mock('../../../../store', () => ({
  usePaymentsStore: jest
    .fn()
    .mockReturnValue([{ name: 'firstCard', paymentToken: 'token' }]),
  STORE_PROPS: {},
  useGetPaymentService: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('@namespace/pankeeper', () => ({
  PanKeeperForm: () => null
}));

describe('@payments-sw/src/components/Withdraw/PaymentForms/Epay', () => {
  it('should render form', () => {
    const { container } = render(
      <EpayWithdrawForm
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
      <EpayWithdrawForm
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
