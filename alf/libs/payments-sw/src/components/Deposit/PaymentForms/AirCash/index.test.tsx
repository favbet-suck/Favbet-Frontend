import { ReactNode, useContext } from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { useReferenceStore } from '@namespace/common';
import { FORM_COMPONENTS_TYPES, FormBuilder } from '@namespace/forms';
import { useTokens } from '../../../../hooks';
import { useGetPaymentService } from '../../../../store';
import { AirCashDepositForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: (data: Record<string, unknown>) => void;
  components?: Array<{ type?: string }>;
};

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn()
  }),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/layout', () => ({
  WRAPPER_TYPES: {
    PRE_MATCH_ROUTES_WRAPPER: 'PRE_MATCH_ROUTES_WRAPPER'
  }
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('@namespace/cms', () => ({
  PageContext: 'PageContext'
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('./InfoMsg', () => ({
  InfoMsg: (props: Record<string, unknown>) =>
    global.mockComponent('InfoMsg')(props)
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
    SELECT: 'SELECT',
    AMOUNT_INPUT_FIELD: 'AMOUNT_INPUT_FIELD'
  },
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    onAddToken: jest.fn(),
    isFetchingCards: false
  })
}));

jest.mock('../../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue({
    activePaymentType: 'deposit',
    userTokens: [{ name: 'firstCard', paymentToken: 'token' }]
  }),
  STORE_PROPS: {},
  paymentsActions: {
    DEPOSIT: jest.fn()
  },
  useGetPaymentService: jest.fn().mockReturnValue({
    preset: [50, 100, 300]
  })
}));

jest.mock('@namespace/user', () => ({
  cryptoRateActions: {
    LOAD_CRYPTO_RATE: jest.fn()
  }
}));

jest.mock('@namespace/common', () => ({
  useReferenceStore: jest.fn(),
  useReferenceState: jest.fn(),
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: false,
    getConvertedAmount: jest.fn().mockReturnValue({
      amounts: [10],
      currency: ''
    })
  }),
  lazyComponent: jest.fn()
}));

jest.mock('../../../../common/Tax', () => ({
  Tax: (props: Record<string, unknown>) => <div {...props} />
}));

jest.mock('./TaxComponentTitle', () => ({
  TaxComponentTitle: (props: Record<string, unknown>) => <div {...props} />
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

const useContextMock = jest.mocked(useContext);
const useReferenceStoreMock = jest.mocked(useReferenceStore);
const useTokensMock = jest.mocked(useTokens);
const useGetPaymentServiceMock = jest.mocked(useGetPaymentService);
const FormBuilderMock = jest.mocked(FormBuilder);

describe('@payments-sw/src/components/Deposit/PaymentForms/AirCash', () => {
  const defaultProps = {
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true,
    onDeposit: jest.fn()
  };

  beforeEach(() => {
    useContextMock.mockImplementation((context) => {
      if ((context as unknown as string) === 'PageContext') {
        return {
          page: {
            pageConfig: {
              taxComponent: 'OUGTax'
            }
          }
        };
      }

      return [];
    });

    useReferenceStoreMock.mockReturnValue([]);
  });

  it('CommonForm renders', () => {
    const { container } = render(<AirCashDepositForm {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });

  it('should render input', () => {
    const { getByTestId, queryByTestId } = render(
      <AirCashDepositForm {...defaultProps} />
    );
    const targetNode = getByTestId('type-switcher');
    fireEvent.click(targetNode);

    expect(queryByTestId(FORM_COMPONENTS_TYPES.SELECT)).not.toBeInTheDocument();
  });

  it('should call onDeposit callback', () => {
    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <AirCashDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onDepositMock).toHaveBeenCalled();
  });

  it('should call addToken if user didnt has token and withoutToken === false', async () => {
    const amount = 10;
    const paymentToken = 'test-token';

    FormBuilderMock.mockImplementation(({ onSubmit }: MockComponentProps) => {
      const mockSubmitData = { token: '', amount };
      return (
        <button data-testid="btn" onClick={() => onSubmit?.(mockSubmitData)}>
          Submit
        </button>
      );
    });
    useGetPaymentServiceMock.mockReturnValueOnce({
      withoutToken: false
    } as ReturnType<typeof useGetPaymentService>);
    const onAddTokenMock = jest
      .fn()
      .mockReturnValue(Promise.resolve({ paymentToken }));
    useTokensMock.mockReturnValue({
      onAddToken: onAddTokenMock
    } as unknown as ReturnType<typeof useTokens>);
    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <AirCashDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    await act(() => Promise.resolve());

    const expectedMockDepositParams = {
      amount,
      paymentToken
    };

    expect(onAddTokenMock).toHaveBeenCalled();
    expect(onDepositMock).toHaveBeenCalledWith(expectedMockDepositParams);
  });

  it('should not call addToken if withoutToken === true', async () => {
    useContextMock.mockImplementation((context) => {
      if ((context as unknown as string) === 'SWPaymentsContext') {
        return [
          {
            activeServiceId: 10119,
            activePaymentType: 'deposit',
            userTokens: [{ name: 'firstCard', paymentToken: 'token' }]
          }
        ];
      }

      return [];
    });
    useReferenceStoreMock.mockReturnValue([]);

    useGetPaymentServiceMock.mockReturnValueOnce({
      withoutToken: true
    } as ReturnType<typeof useGetPaymentService>);

    const amount = 10;

    FormBuilderMock.mockImplementation(({ onSubmit }: MockComponentProps) => {
      const mockSubmitData = { amount };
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
      <AirCashDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    await act(() => Promise.resolve());

    const expectedMockDepositParams = {
      amount,
      isNodePayments: true
    };

    expect(onAddTokenMock).not.toHaveBeenCalled();
    expect(onDepositMock).toHaveBeenCalledWith(expectedMockDepositParams);
  });

  it('the AMOUNT_INPUT_FIELD should have taxComponent if taxComponent is defined in page config', async () => {
    FormBuilderMock.mockImplementation(({ components }: MockComponentProps) => {
      return <div data-testid="FormBuilder" data-components={components} />;
    });
    const onDepositMock = jest.fn();
    render(<AirCashDepositForm {...defaultProps} onDeposit={onDepositMock} />);

    expect(FormBuilderMock).toHaveBeenCalledWith(
      expect.objectContaining({
        components: expect.arrayContaining([
          expect.objectContaining({
            type: 'AMOUNT_INPUT_FIELD',
            taxComponent: expect.anything()
          })
        ])
      }),
      undefined
    );
  });

  it('the AMOUNT_INPUT_FIELD should not have taxComponent if taxComponent is not defined in page config', async () => {
    useContextMock.mockImplementation((context) => {
      if ((context as unknown as string) === 'SWPaymentsContext') {
        return [
          {
            activeServiceId: 10119,
            activePaymentType: 'deposit',
            userTokens: [{ name: 'firstCard', paymentToken: 'token' }]
          }
        ];
      }

      if ((context as unknown as string) === 'PageContext') {
        return {
          page: {
            pageConfig: {
              taxComponent: undefined
            }
          }
        };
      }

      return [];
    });

    useReferenceStoreMock.mockReturnValue([]);

    FormBuilderMock.mockImplementation(({ components }: MockComponentProps) => {
      return <div data-testid="FormBuilder" data-components={components} />;
    });

    const onDepositMock = jest.fn();
    render(<AirCashDepositForm {...defaultProps} onDeposit={onDepositMock} />);

    expect(FormBuilderMock).toHaveBeenCalledWith(
      expect.objectContaining({
        components: expect.arrayContaining([
          expect.objectContaining({
            type: 'AMOUNT_INPUT_FIELD',
            taxComponent: undefined
          })
        ])
      }),
      undefined
    );
  });
});
