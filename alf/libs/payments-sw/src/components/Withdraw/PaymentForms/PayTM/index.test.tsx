import type { JSX } from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react';
import { FormBuilder } from '@namespace/forms';
import { PayTMWithdrawForm } from './index';

jest.mock('@namespace/pankeeper', () => ({
  PanKeeperForm: () => null
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({
    children,
    ...props
  }: {
    children: JSX.Element;
    props: unknown;
  }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: () => ({
    payments: {
      isWithdrawalWithCentsAllowed: false
    }
  })
}));

jest.mock('../../../../common/Tax', () => ({
  Tax: () => <div>Mocked tax component</div>
}));

let mockOnAddToken: jest.Mock;
jest.mock('../../../../hooks', () => {
  mockOnAddToken = jest.fn().mockResolvedValue({
    paymentToken: 'new token'
  });

  return {
    useTokens: jest.fn().mockReturnValue({
      isFetchingCards: false,
      onAddToken: mockOnAddToken
    })
  };
});

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest.fn().mockImplementation(({ onSubmit }) => {
    const mockSubmitData = {
      selectedToken: 'test-token',
      amount: 10,
      password: 'password'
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

jest.mock('../../../../common/PaymentFormTypeRadio', () => ({
  PaymentFormTypeRadio: ({
    setFormView,
    ...props
  }: {
    setFormView: (arg: string) => void;
  }) => (
    <button
      data-testid="type-switcher"
      onClick={() => setFormView('secondary')}
      {...props}
    />
  )
}));

describe('PayTMWithdrawForm', () => {
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;
  const resultData = null;
  const onWithdraw = jest.fn();

  it('should call onWithdraw with correct arguments after click on submit button', () => {
    const { getByTestId } = render(
      <PayTMWithdrawForm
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
        paymentToken: 'test-token'
      },
      { methods: 'mockedMethods' }
    );
  });

  it('should onAddToken when tokenValue is not defined', async () => {
    (FormBuilder as jest.Mock).mockImplementationOnce(({ onSubmit }) => {
      const mockSubmitData = {
        amount: 10,
        password: 'password'
      };
      return (
        <button
          data-testid="submit-button"
          onClick={() => onSubmit(mockSubmitData, 'mockedMethods')}
        >
          Submit
        </button>
      );
    });

    const { getByTestId } = render(
      <PayTMWithdrawForm
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
        onWithdraw={onWithdraw}
        resultData={resultData}
      />
    );

    const button = getByTestId('submit-button');

    fireEvent.click(button);

    await waitFor(() => {
      expect(mockOnAddToken).toHaveBeenCalledTimes(1);
    });
  });
});
