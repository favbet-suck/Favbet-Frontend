import { ReactNode } from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { BCWithdrawForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: (data: { amount: number; password?: string }) => void;
};

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({})
}));

jest.mock('../../../../hooks', () => ({
  useBCManagement: jest.fn().mockReturnValue({
    isCardsLoaded: true,
    cardList: [{ cardNumber: '1111111111111111', cardMask: '1111********1111' }]
  }),
  usePaymentFormModal: jest.fn().mockImplementation(() => ({
    showModal: jest.fn(),
    hideModal: jest.fn(),
    modalTitle: 'modalTitle',
    isOpenModal: false
  })),
  usePaymentMessages: jest.fn().mockReturnValue({
    paymentServiceMessages: [],
    paymentSchemeMessages: [],
    bankMessages: []
  }),
  useSupportMail: jest.fn()
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ onSubmit, ...props }: MockComponentProps) => (
    <button
      data-testId="button"
      onClick={() => onSubmit?.({ amount: 100, password: 'random-pass' })}
      {...props}
    />
  ),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {},
  CUSTOM_MSG_ERRORS_TYPES: {},
  DocRequestedMsg: (props: Record<string, unknown>) =>
    global.mockComponent('DocRequestedMsg')(props)
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((v) => v)
  })
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props: Record<string, unknown>) => global.mockComponent('Icon')(props)
}));

jest.mock('../../../../common/Tax', () => ({
  Tax: (props: Record<string, unknown>) => global.mockComponent('Tax')(props)
}));

jest.mock('@namespace/pankeeper', () => ({
  PanKeeperForm: (props: Record<string, unknown>) =>
    global.mockComponent('PanKeeperForm')(props)
}));

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn(() => Promise.resolve([]))
}));

jest.mock('../../../../store', () => ({
  useGetPaymentService: jest.fn(() => ({})),
  usePaymentsStore: jest.fn().mockReturnValue({ activeServiceId: 10120 }),
  STORE_PROPS: {
    ACTIVE_SERVICE_ID: 'ACTIVE_SERVICE_ID'
  }
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: jest.fn().mockReturnValue({}),
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'ALERT_NOTIFICATION'
  },
  getPartnerComponent: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useGetCurrencySymbol: jest.fn(() => (value: string) => value)
}));

jest.mock('../../../../common/CreateMicrotransactionModal', () => ({
  CreateMicrotransactionModal: ({ children, ...props }: MockComponentProps) => {
    const { onSubmit, ...rest } = props;
    onSubmit?.toString();
    return <div {...rest}>{children}</div>;
  }
}));

jest.mock('../constants', () => ({
  paymentSystemsMethodsType: {
    BANK_CARD_PS: 'bank'
  }
}));

const useOtherSettingsMock = jest.mocked(useOtherSettings);

describe('@payments-sw/src/components/Withdraw/PaymentForms/BC', () => {
  it('should call onWithdraw callback', async () => {
    const onWithdrawMock = jest.fn();
    const { getByTestId } = render(
      <BCWithdrawForm
        onWithdraw={onWithdrawMock}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={false}
        resultData={null}
      />
    );
    const targetBtnNode = getByTestId('button');
    fireEvent.click(targetBtnNode);
    await act(() => Promise.resolve());

    const expectedParam1 = {
      amount: 100,
      password: 'random-pass',
      cardHash: undefined
    };

    const expectedParam2 = { methods: undefined };

    expect(onWithdrawMock).toHaveBeenCalledWith(expectedParam1, expectedParam2);
  });

  it('should call onWithdraw callback w/o password', async () => {
    useOtherSettingsMock.mockReturnValue({
      isPasswordSkipped: true
    });

    const onWithdrawMock = jest.fn();
    const { getByTestId } = render(
      <BCWithdrawForm
        onWithdraw={onWithdrawMock}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={false}
        resultData={null}
      />
    );
    const targetBtnNode = getByTestId('button');
    fireEvent.click(targetBtnNode);
    await act(() => Promise.resolve());

    const expectedParam1 = {
      amount: 100,
      cardHash: undefined
    };

    const expectedParam2 = { methods: undefined };

    expect(onWithdrawMock).toHaveBeenCalledWith(expectedParam1, expectedParam2);
  });
});
