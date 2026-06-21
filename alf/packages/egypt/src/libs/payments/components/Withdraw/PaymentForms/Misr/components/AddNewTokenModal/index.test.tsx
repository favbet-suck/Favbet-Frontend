import React, { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { AddNewTokenModal } from './index';

jest.mock('@namespace/user', () => ({}));

let mockFormBuilder: jest.Mock;

jest.mock('@namespace/forms', () => {
  mockFormBuilder = jest
    .fn()
    .mockImplementation((props: object) => <div {...props}>FormBuilder</div>);

  return {
    FORM_COMPONENTS_TYPES: {
      AMOUNT_INPUT_FIELD: 'AMOUNT_INPUT_FIELD',
      INPUT_FIELD: 'INPUT_FIELD',
      SELECT: 'SELECT',
      SUBMIT_BUTTON: 'SUBMIT_BUTTON'
    },
    FORM_VALIDATION_TYPES: {
      REQUIRED: 'REQUIRED',
      AMOUNT: 'AMOUNT',
      MIN_VALIDATOR: 'MIN_VALIDATOR',
      MAX_VALIDATOR: 'MAX_VALIDATOR',
      CREDIT_CARD_NUMBER_VALIDATOR: 'CREDIT_CARD_NUMBER_VALIDATOR',
      PHONE_SPECIFIC_FORMAT: 'PHONE_SPECIFIC_FORMAT'
    },
    FormBuilder: mockFormBuilder
  };
});

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ t: (k: string) => k })
}));

jest.mock('@namespace/account/src/hooks/useStatuses', () => ({
  useStatuses: () => ({ isPassportVerifiedByRisk: false })
}));

jest.mock('@namespace/payments-sw', () => ({
  STORE_PROPS: { ACTIVE_PAYMENT_TYPE: 'ACTIVE_PAYMENT_TYPE' },
  usePaymentsStore: () => 'Misr',
  useTokens: () => ({ onAddToken: jest.fn() }),
  PaymentFormModal: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  )
}));

jest.mock('@namespace/icons2', () => ({
  Flag: () => <span />
}));

describe('AddNewTokenModal', () => {
  it('bankName selector should have correct props', () => {
    render(
      <AddNewTokenModal
        type="bankCard"
        amount="100"
        minWithdrawal={10}
        maxWithdrawal={1000}
        currency="EGP"
        swiftCodes={{}}
        isCreatingTransaction={false}
        onSuccess={jest.fn()}
        hideModal={jest.fn()}
      />
    );

    const props = mockFormBuilder.mock.calls[0][0];
    const { components } = props;

    const bankNameSelect = components.find(
      (component: Record<string, string>) => component?.name === 'bankName'
    );

    expect(bankNameSelect).toEqual({
      classNames: {
        labelClassName: 'fieldLabel'
      },
      label: 'web.balance.bank.title',
      name: 'bankName',
      options: expect.any(Array),
      placeholder: 'web.balance.bank.placeholder',
      type: 'SELECT',
      validationTypes: ['REQUIRED']
    });
  });
});
