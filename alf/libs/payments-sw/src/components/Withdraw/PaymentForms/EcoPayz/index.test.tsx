import { FC, ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { EcoPayzWithdrawForm as EcoPayzWithdrawFormComponent } from './index';

const EcoPayzWithdrawForm = EcoPayzWithdrawFormComponent as FC<{
  isCreatingTransaction: unknown;
  shouldShowAmountCurrency: unknown;
  onWithdraw: unknown;
  resultData: unknown;
}>;

jest.mock('@namespace/pankeeper', () => ({
  PanKeeperForm: () => null
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({
    children,
    ...props
  }: {
    children: ReactNode;
    props: unknown;
  }) => <div {...props}>{children}</div>
}));

jest.mock('../../../../hooks', () => ({
  useTokens: jest.fn().mockReturnValue({
    isFetchingCards: false
  })
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: () => ({
    payments: {
      isWithdrawalWithCentsAllowed: false
    }
  })
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest.fn().mockImplementation(({ onSubmit }) => {
    const mockSubmitData = {
      amount: 10,
      password: 'password',
      selectedToken: 'mocked tocken'
    };
    return (
      <button
        data-testid="submit-button"
        onClick={() => onSubmit(mockSubmitData, 'mockedMethods')}
      >
        Submit
      </button>
    );
  }),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

describe('EcoPayzWithdrawForm', () => {
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;
  const resultData = null;
  const onWithdraw = jest.fn();

  it('should call onWithdraw with correct arguments after click on submit button', () => {
    const { getByTestId } = render(
      <EcoPayzWithdrawForm
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
        onWithdraw={onWithdraw}
        resultData={resultData}
      />
    );

    const button = getByTestId('submit-button');

    fireEvent.click(button);

    expect(onWithdraw).toHaveBeenCalledWith(
      {
        amount: 10,
        password: 'password',
        paymentToken: 'mocked tocken'
      },
      { methods: 'mockedMethods' }
    );
  });
});
