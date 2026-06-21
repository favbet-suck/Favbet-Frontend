import { ReactNode } from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { usePaymentFormModal } from '../../../../hooks';
import { BCDepositForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: (data: { amount: number }) => void;
  components?: Array<{
    fields?: Array<{
      actions?: Array<{ actionType: string; cb: () => void }>;
    }>;
  }>;
};

jest.mock('../../../../hooks', () => ({
  useBCManagement: jest.fn().mockReturnValue({
    isCardsLoaded: true,
    cardList: [{ cardNumber: '1111111111111111', cardMask: '1111********1111' }]
  }),
  useGetDefaultDepositAmount: jest.fn().mockReturnValue(''),
  usePaymentFormModal: jest.fn().mockReturnValue({}),
  usePaymentMessages: jest.fn().mockReturnValue({
    paymentServiceMessages: [],
    paymentSchemeMessages: [],
    bankMessages: []
  })
}));

jest.mock('@namespace/bonuses', () => ({
  BonusSlider: () => <div>Bonus slider</div>
}));

jest.mock('../../../../utils', () => ({
  isWallet: jest.fn(),
  isWalletType: jest.fn()
}));

jest.mock('@namespace/pankeeper', () => ({
  PanKeeperForm: (props: Record<string, unknown>) =>
    global.mockComponent('PanKeeperForm')(props)
}));

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn(() => Promise.resolve([])),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  }
}));

jest.mock('@namespace/analytics', () => ({
  useLogAmplitude: jest.fn().mockReturnValue(() => jest.fn()),
  LOG_ACTIONS: {}
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({
    onSubmit,
    components = [],
    ...props
  }: MockComponentProps) => {
    const fieldsConfig = components.find(({ fields }) => fields)?.fields ?? [];
    const actionList =
      fieldsConfig.find(({ actions }) => actions)?.actions ?? [];

    return (
      <>
        {actionList.map(({ actionType, cb }) => (
          <div onClick={cb} key={actionType} data-testId={actionType}>
            {actionType}
          </div>
        ))}
        <button
          data-testId="button"
          onClick={() => onSubmit?.({ amount: 100 })}
          {...props}
        />
      </>
    );
  },
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue({
    activeServiceId: 10313
  }),
  useGetPaymentService: jest.fn(() => ({})),
  STORE_PROPS: {}
}));

jest.mock('@namespace/themes', () => ({
  ...jest.requireActual('@namespace/themes'),
  useThemeComponents: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/common', () => ({
  useGetCurrencySymbol: jest.fn(() => (value: string) => value)
}));

jest.mock('../../../../common/PaymentFormModal', () => ({
  PaymentFormModal: (props: Record<string, unknown>) =>
    global.mockComponent('PaymentFormModal')(props)
}));

jest.mock('./components/DeleteForm', () => ({
  __esModule: true,
  default: (props: Record<string, unknown>) =>
    global.mockComponent('DeleteForm')(props)
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({})
}));

const usePaymentFormModalMock = jest.mocked(usePaymentFormModal);

describe('@payments-sw/src/components/Deposit/PaymentForms/BC', () => {
  const defaultProps = {
    isCreatingTransaction: false,
    onDeposit: jest.fn()
  };

  it('should call onDeposit callback', async () => {
    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <BCDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('button');
    fireEvent.click(targetBtnNode);
    await act(() => Promise.resolve());

    expect(onDepositMock).toHaveBeenCalledWith(
      expect.objectContaining({
        screenHeight: expect.any(Number),
        screenWidth: expect.any(Number)
      }),
      'balance.deposit.form.success'
    );
  });

  it('should call showModal with parameters after press the delete btn', () => {
    const label = 'web.pankeeper.delete.card';
    const actionId = 'delete';
    const showModalMock = jest.fn();
    usePaymentFormModalMock.mockImplementation(
      () =>
        ({
          showModal: showModalMock
        }) as unknown as ReturnType<typeof usePaymentFormModal>
    );
    const { getByTestId } = render(<BCDepositForm {...defaultProps} />);

    const deleteBtn = getByTestId(actionId);
    fireEvent.click(deleteBtn);

    expect(showModalMock).toHaveBeenCalledWith(label, actionId);
  });
});
