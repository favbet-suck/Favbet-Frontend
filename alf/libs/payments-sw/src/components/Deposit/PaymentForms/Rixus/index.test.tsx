import { ReactNode } from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { FORM_COMPONENTS_TYPES, FormBuilder } from '@namespace/forms';
import { useTokens } from '../../../../hooks';
import { RixusDepositForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  components?: Array<{ type?: string }>;
  onSubmit?: (data: Record<string, unknown>) => void;
};

jest.mock('../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/common', () => ({
  useCurrencyConvertation: jest.fn().mockReturnValue({
    getConvertedAmount: jest.fn().mockReturnValue({
      amounts: 10,
      currency: 'UAH'
    })
  })
}));

jest.mock('@namespace/bonuses', () => ({
  BonusSlider: () => <div>Bonus slider</div>
}));

jest.mock('../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    onAddToken: jest.fn(),
    isFetchingCards: false
  }),
  useInitialDepositAmount: jest.fn().mockReturnValue(100)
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
    .mockImplementation(
      ({
        children,
        components = [],
        onSubmit,
        ...props
      }: MockComponentProps) => {
        const [firstControl] = components;
        const mockSubmitData = {
          selectedToken: 'test-token',
          amount: 10
        };
        if (firstControl) {
          return (
            <>
              <div data-testid={firstControl.type} {...props}>
                {children}
              </div>
              <button
                data-testid="btn"
                onClick={() => onSubmit?.(mockSubmitData)}
              >
                Submit
              </button>
            </>
          );
        }
        return <div {...props}>{children}</div>;
      }
    ),
  FORM_COMPONENTS_TYPES: {
    INPUT_FIELD: 'INPUT_FIELD',
    SELECT: 'SELECT'
  },
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue({
    activeServiceId: 10195,
    userTokens: [{ name: 'firstCard', paymentToken: 'token' }]
  }),
  STORE_PROPS: {},
  useGetPaymentService: jest.fn().mockReturnValue({})
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

const useTokensMock = jest.mocked(useTokens);
const FormBuilderMock = jest.mocked(FormBuilder);

describe('@payments-sw/src/components/Deposit/PaymentForms/Rixus', () => {
  const defaultProps = {
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true,
    onDeposit: jest.fn()
  };

  it('CommonForm renders', () => {
    const { container } = render(<RixusDepositForm {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });

  it('should not render select', () => {
    const { getByTestId, queryByTestId } = render(
      <RixusDepositForm {...defaultProps} />
    );
    const targetNode = getByTestId('type-switcher');
    fireEvent.click(targetNode);

    expect(queryByTestId(FORM_COMPONENTS_TYPES.SELECT)).toBeInTheDocument();
  });

  it('should call onDeposit callback', () => {
    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <RixusDepositForm
        onDeposit={onDepositMock}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={true}
      />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onDepositMock).toHaveBeenCalled();
  });

  it('should call addToken', async () => {
    FormBuilderMock.mockImplementation(({ onSubmit }: MockComponentProps) => {
      const mockSubmitData = { token: '', cpfNumber: '' };
      return (
        <button data-testid="btn" onClick={() => onSubmit?.(mockSubmitData)}>
          Submit
        </button>
      );
    });
    const onAddTokenMock = jest
      .fn()
      .mockReturnValue(Promise.resolve({ paymentToken: 'test-token' }));
    useTokensMock.mockReturnValue({
      onAddToken: onAddTokenMock
    } as unknown as ReturnType<typeof useTokens>);
    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <RixusDepositForm
        onDeposit={onDepositMock}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={true}
      />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    await act(() => Promise.resolve());

    expect(onAddTokenMock).toHaveBeenCalled();
    expect(onDepositMock).toHaveBeenCalled();
  });
});
