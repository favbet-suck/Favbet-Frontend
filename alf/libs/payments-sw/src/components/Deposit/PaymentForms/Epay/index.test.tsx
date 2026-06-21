import { ReactNode } from 'react';
import { act, fireEvent, render, waitFor } from '@testing-library/react';
import { FORM_COMPONENTS_TYPES, FormBuilder } from '@namespace/forms';
import { useTokens } from '../../../../hooks';
import { EpayDepositForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  components?: Array<{ type?: string }>;
  onSubmit?: (data: Record<string, unknown>) => void;
};

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn().mockReturnValue({ replace: jest.fn() })
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn()
  }),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/games', () => ({
  bonusesActions: {
    FETCH_WAGER_BONUSES: jest.fn()
  }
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

jest.mock('../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    onAddToken: jest.fn(),
    isFetchingCards: false
  }),
  useUkrainePaymentRedirect: jest.fn().mockReturnValue(null),
  useInitialDepositAmount: jest.fn().mockReturnValue(100)
}));

jest.mock('../../../../store', () => ({
  usePaymentsStore: jest
    .fn()
    .mockReturnValue([{ name: 'firstCard', paymentToken: 'token' }]),
  STORE_PROPS: {},
  paymentsActions: {
    DEPOSIT: jest.fn()
  },
  useGetPaymentService: jest.fn().mockReturnValue({})
}));

const useTokensMock = jest.mocked(useTokens);
const FormBuilderMock = jest.mocked(FormBuilder);

describe('@payments-sw/src/components/Deposit/PaymentForms/Epay', () => {
  const defaultProps = {
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true,
    onDeposit: jest.fn()
  };

  it('CommonForm renders', () => {
    const { container } = render(<EpayDepositForm {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });

  it('should render input', () => {
    const { getByTestId, queryByTestId } = render(
      <EpayDepositForm {...defaultProps} />
    );
    const targetNode = getByTestId('type-switcher');
    fireEvent.click(targetNode);

    expect(queryByTestId(FORM_COMPONENTS_TYPES.SELECT)).not.toBeInTheDocument();
  });

  it('should call onDeposit callback', () => {
    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <EpayDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onDepositMock).toHaveBeenCalled();
  });

  it('should call addToken', async () => {
    FormBuilderMock.mockImplementation(({ onSubmit }: MockComponentProps) => {
      const mockSubmitData = { token: '' };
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
      <EpayDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    await act(() => Promise.resolve());

    expect(onAddTokenMock).toHaveBeenCalled();
    expect(onDepositMock).toHaveBeenCalled();
  });

  it('should remove non-digit characters from token before calling addToken', async () => {
    FormBuilderMock.mockImplementation(({ onSubmit }: MockComponentProps) => {
      const mockSubmitData = { token: '1234 - 5678 - 9012 - 3456' };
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
      <EpayDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    await waitFor(() => {
      expect(onAddTokenMock).toHaveBeenCalledWith('1234567890123456');
    });
  });
});
