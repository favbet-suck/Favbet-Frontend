import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { FormBuilder } from '@namespace/forms';
import { PraxisWithdrawForm } from './index';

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
  FORM_COMPONENTS_TYPES: { SUBMIT_BUTTON: 'SUBMIT_BUTTON' },
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('@namespace/themes', () => ({
  ...jest.requireActual('@namespace/themes'),
  useColorScheme: jest.fn().mockReturnValue({
    colorScheme: { selectedColorMode: 'light' }
  })
}));

jest.mock('@namespace/user', () => ({}));

describe('PraxisWithdrawForm', () => {
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;
  const resultData = null;
  const onWithdraw = jest.fn();

  it('should call onWithdraw with correct arguments after click on submit button', () => {
    const { getByTestId } = render(
      <PraxisWithdrawForm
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
        password: 'password'
      },
      { methods: 'mockedMethods', showMsg: false }
    );
  });

  it('the submit button should be disabled if form is invalid or empty', () => {
    render(
      <PraxisWithdrawForm
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
        onWithdraw={onWithdraw}
        resultData={resultData}
      />
    );

    const expected = expect.objectContaining({
      components: expect.arrayContaining([
        expect.objectContaining({
          enableIsValid: true,
          type: 'SUBMIT_BUTTON'
        })
      ])
    });

    expect(FormBuilder).toHaveBeenCalledWith(expected, undefined);
  });
});
