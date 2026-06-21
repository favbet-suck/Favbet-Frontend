import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { FORM_COMPONENTS_TYPES } from '@namespace/forms';
import { useGetPaymentService } from '../../../../store';
import { CorvusPayDepositForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  components?: Array<{ type?: string }>;
  onSubmit?: (data: { amount: string }) => void;
};

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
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
          amount: '10'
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
    AMOUNT_INPUT_FIELD: 'AMOUNT_INPUT_FIELD'
  },
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({
    currency: 'HRK'
  })
}));

jest.mock('@namespace/common', () => ({
  Amount: ({ amount, ...props }: { amount: string }) => (
    <span {...props}>{amount}</span>
  ),
  lazyComponent: jest.fn(),
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: true,
    getConvertedAmount: jest.fn().mockReturnValue({
      amounts: '10',
      currency: 'HRK'
    })
  })
}));

jest.mock('../../../../hooks', () => ({
  useInitialDepositAmount: jest.fn().mockReturnValue(100)
}));

jest.mock('./InfoMsg', () => ({
  InfoMsg: () => <div data-testid="info-message" />
}));

const useGetPaymentServiceMock = jest.mocked(useGetPaymentService);

describe('@payments-sw/src/components/Deposit/PaymentForms/Corvus', () => {
  const defaultProps = {
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true,
    onDeposit: jest.fn()
  };

  it('CorvusForm renders', () => {
    const { container } = render(<CorvusPayDepositForm {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });

  it('should render input', () => {
    const { getByTestId } = render(<CorvusPayDepositForm {...defaultProps} />);

    expect(
      getByTestId(FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD)
    ).toBeInTheDocument();
  });

  it('should call onDeposit callback', () => {
    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <CorvusPayDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onDepositMock).toHaveBeenCalled();
  });

  it('should render InfoMsg component if hasInfoMessage is true', () => {
    useGetPaymentServiceMock.mockReturnValueOnce({
      currency: 'HRK',
      hasInfoMessage: true
    } as ReturnType<typeof useGetPaymentService>);

    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <CorvusPayDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const infoMsg = getByTestId('info-message');

    expect(infoMsg).toBeInTheDocument();
  });

  it('should not render InfoMsg component if hasInfoMessage is false', () => {
    useGetPaymentServiceMock.mockReturnValueOnce({
      currency: 'HRK',
      hasInfoMessage: false
    } as ReturnType<typeof useGetPaymentService>);

    const onDepositMock = jest.fn();
    const { queryByTestId } = render(
      <CorvusPayDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const infoMsg = queryByTestId('info-message');

    expect(infoMsg).not.toBeInTheDocument();
  });

  it('should call onDeposit with isNodePayments: true and version: v2 when isNodePayments is true', () => {
    useGetPaymentServiceMock.mockReturnValueOnce({
      currency: 'HRK',
      isNodePayments: true
    } as ReturnType<typeof useGetPaymentService>);

    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <CorvusPayDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onDepositMock).toHaveBeenCalledWith({
      amount: '10',
      isNodePayments: true,
      version: 'v2'
    });
  });

  it('should call onDeposit with isNodePayments: undefined and version: undefined when isNodePayments is not provided', () => {
    useGetPaymentServiceMock.mockReturnValueOnce({
      currency: 'HRK'
    } as ReturnType<typeof useGetPaymentService>);

    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <CorvusPayDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onDepositMock).toHaveBeenCalledWith({
      amount: '10',
      isNodePayments: undefined,
      version: undefined
    });
  });

  it('should call onDeposit with isNodePayments: false and version: undefined when isNodePayments is false', () => {
    useGetPaymentServiceMock.mockReturnValueOnce({
      currency: 'HRK',
      isNodePayments: false
    } as ReturnType<typeof useGetPaymentService>);

    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <CorvusPayDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onDepositMock).toHaveBeenCalledWith({
      amount: '10',
      isNodePayments: false,
      version: undefined
    });
  });
});
