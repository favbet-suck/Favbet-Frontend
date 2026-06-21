import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { MultipleTokenForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: (data: Record<string, unknown>) => void;
};

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    payments: {}
  })
}));

jest.mock('../../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('../../../../../common/PaymentFormTypeRadio', () => ({
  PaymentFormTypeRadio: ({
    setFormView,
    ...props
  }: {
    setFormView: (view: string) => void;
  }) => <button onClick={() => setFormView('secondary')} {...props} />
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
  FormBuilder: jest
    .fn()
    .mockImplementation(({ onSubmit }: MockComponentProps) => {
      const mockSubmitData = {
        selectedToken: 'test-token',
        amount: 10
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

jest.mock('../../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    onAddToken: jest.fn(),
    isFetchingCards: false
  })
}));

jest.mock('../../../../../store', () => ({
  usePaymentsStore: jest
    .fn()
    .mockReturnValue([{ name: 'firstIban', paymentToken: 'token' }]),
  STORE_PROPS: {},
  useGetPaymentService: jest.fn().mockReturnValue({})
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/CorvusPay', () => {
  it('should render form', () => {
    const { container } = render(
      <MultipleTokenForm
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
      <MultipleTokenForm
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
