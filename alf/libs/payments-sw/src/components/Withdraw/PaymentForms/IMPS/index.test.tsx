import type { JSX } from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react';
import { FormBuilder } from '@namespace/forms';
import { IMPSWithdrawForm } from './index';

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
let mockOnUpdateToken: jest.Mock;
jest.mock('../../../../hooks', () => {
  mockOnAddToken = jest.fn().mockResolvedValue({
    paymentToken: 'new token'
  });

  mockOnUpdateToken = jest.fn().mockResolvedValue(null);

  return {
    useTokens: jest.fn().mockReturnValue({
      isFetchingCards: false,
      onAddToken: mockOnAddToken,
      onUpdateToken: mockOnUpdateToken
    })
  };
});

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest.fn().mockImplementation(({ onSubmit }) => {
    const mockSubmitData = {
      amount: '10',
      password: 'mocked password',
      token: 'mocked token',
      firstName: 'mocked first name',
      lastName: 'mocked last name',
      ifscCode: 'mocked ifscCode',
      selectedToken: 'mocked selectedToken',
      selectedFirstName: 'mocked selectedFirstName',
      selectedLastName: 'mocked selectedLastName',
      selectedIfscCode: 'mocked selectedIfscCode'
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

describe('IMPSWithdrawForm', () => {
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;
  const resultData = null;
  const onWithdraw = jest.fn();

  it('should call onWithdraw with correct arguments after click on submit button', async () => {
    const { getByTestId } = render(
      <IMPSWithdrawForm
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
        onWithdraw={onWithdraw}
        resultData={resultData}
      />
    );

    const button = getByTestId('submit-button');

    fireEvent.click(button);

    await waitFor(() => {
      expect(onWithdraw).toHaveBeenCalledWith(
        {
          amount: '10',
          password: 'mocked password',
          paymentToken: 'mocked selectedToken'
        },
        { methods: 'mockedMethods' }
      );
    });
  });

  it('should onAddToken when tokenValue is not defined', async () => {
    (FormBuilder as jest.Mock).mockImplementationOnce(({ onSubmit }) => {
      const mockSubmitData = {
        amount: '10',
        password: 'mocked password',
        token: 'mocked token',
        firstName: 'mocked first name',
        lastName: 'mocked last name',
        ifscCode: 'mocked ifscCode'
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
      <IMPSWithdrawForm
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
