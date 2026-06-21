import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { PixWithdrawForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: (data: Record<string, unknown>) => void;
};

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn()
  })
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({})
}));

jest.mock('../../../../common/Tax', () => ({
  Tax: (props: Record<string, unknown>) => global.mockComponent('Tax')(props)
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('../../../../common/PaymentFormTypeRadio', () => ({
  PaymentFormTypeRadio: ({
    setFormView,
    ...props
  }: {
    setFormView: (view: string) => void;
  }) => (
    <button
      data-testid="type-switcher"
      onClick={() => setFormView('secondary')}
      {...props}
    />
  )
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest
    .fn()
    .mockImplementation(({ onSubmit }: MockComponentProps) => {
      const mockSubmitData = {
        selectedToken: 'test-token',
        amount: 10,
        password: 'password'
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

jest.mock('../constants', () => ({
  paymentSystemsComponentsMap: {},
  paymentSystemsMethodsType: {},
  PAYMENT_SYSTEMS_COMPONENTS_MAP: {}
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
  useGetPaymentService: jest.fn().mockReturnValue({
    name: 'user',
    default: 0,
    currency: 'EUR',
    tax: 'tax'
  })
}));

describe('@payments-sw/src/components/Withdraw/PaymentForms/Pix', () => {
  it('should render form', () => {
    const { container } = render(
      <PixWithdrawForm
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
      <PixWithdrawForm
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
