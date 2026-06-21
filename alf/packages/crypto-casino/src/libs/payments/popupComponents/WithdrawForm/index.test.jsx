import { render } from '@testing-library/react';
import { useGetPaymentService, useWithdraw } from '@namespace/payments-sw';
import { WITHDRAWAL_REQUIRED_MEMO_TOKENS } from '@namespace/payments-sw/src/constants';
import { WithdrawForm } from './index';

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ onSubmit, ...props }) => {
    const mockFormData = {
      amount: '1',
      cryptoAddress: 'abcd',
      currency: 'ETH',
      isNodePayments: true,
      network: 'ERC20',
      sid: 10375,
      tag: '12345'
    };
    return (
      <button
        data-testId="submit-btn"
        onClick={() => onSubmit(mockFormData)}
        {...props}
      />
    );
  },
  SubmitButton: () => () => <div />,
  InputField: () => () => <div />,
  AmountInputField: () => () => <div />,
  SelectField: () => () => <div />,
  TextareaField: () => () => <div />,
  FormRow: ({ children }) => <>{children}</>,
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {},
  useFormMethods: jest.fn(() => ({
    resetField: jest.fn(),
    watch: jest.fn(),
    setValue: jest.fn()
  }))
}));

jest.mock('../../common/SelectField', () => ({
  SelectField: () => () => <div />
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }) => children
}));

jest.mock('@namespace/account', () => ({
  useStatuses: jest.fn(() => ({
    isPassportInVerification: false
  }))
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {},
  logAction: jest.fn()
}));

jest.mock('@namespace/bonuses', () => ({
  useActiveBsWithdrawBonus: jest.fn(() => false)
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(() => ({
    payments: {
      isWithdrawalWithCentsAllowed: false
    }
  }))
}));

jest.mock('@namespace/helpers', () => ({
  getCountryIdFromCookie: jest.fn(() => 'US')
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: jest.fn((key) => key)
  }))
}));

jest.mock('@namespace/notifications', () => ({
  NOTIFICATION_TYPES: {},
  useNotifications: () => ({
    customNotification: jest.fn()
  })
}));

jest.mock('@namespace/payments-sw', () => ({
  PAYMENT_TYPES: {
    WITHDRAW: 'WITHDRAW'
  },
  PreWagerConfirmModal: ({ onConfirm }) => (
    <button data-testid="pre-wager-confirm-modal" onClick={onConfirm} />
  ),
  useGetPaymentService: jest.fn(() => ({
    serviceId: 12345,
    currencyCode: 'USD',
    activeNetwork: {
      min: 10,
      network: 'some-network'
    }
  })),
  useWithdraw: jest.fn(() => ({
    onWithdraw: jest.fn(),
    isFetching: false
  })),
  useWithdrawHandlers: jest.fn(() => ({
    handleError: jest.fn()
  }))
}));

jest.mock('../../common/Alert', () => ({
  Alert: () => null
}));

jest.mock('../../constants', () => ({
  PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL: 'PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL'
}));

jest.mock('../../hooks', () => ({
  usePaymentNetwork: jest.fn(() => ({
    networkOptions: [],
    handleNetworkChange: jest.fn()
  })),
  usePaymentService: jest.fn(() => ({
    currencyOptions: [],
    handleCurrencyChange: jest.fn()
  }))
}));

jest.mock('../../hooks/usePreWagerBonusesObserverOnWithdraw', () => ({
  usePreWagerBonusesObserverOnWithdraw: jest.fn(() => ({
    onSuccess: jest.fn()
  }))
}));

jest.mock('./Currency', () => ({
  Currency: () => null
}));

jest.mock('./PassportInVerificationMessage', () => ({
  PassportInVerificationMessage: () => null
}));

jest.mock('./Tax', () => ({
  Tax: () => null
}));

describe('WithdrawForm', () => {
  const mockOnWithdraw = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    useWithdraw.mockImplementation(() => ({
      onWithdraw: mockOnWithdraw,
      isFetching: false
    }));
  });

  it('should not include tag field in payload when tagFieldRequired is false', () => {
    useGetPaymentService.mockImplementation(() => ({
      serviceId: 12345,
      currencyCode: 'USD',
      activeNetwork: {
        min: 10,
        network: 'test-network'
      }
    }));
    const { getByTestId } = render(<WithdrawForm />);

    const submitButton = getByTestId('submit-btn');
    submitButton.click();

    const payload = mockOnWithdraw.mock.calls[0][0];

    expect(payload.tag).toEqual(undefined);
  });

  it('should include tag field in payload when tagFieldRequired is true', () => {
    useGetPaymentService.mockImplementation(() => ({
      serviceId: WITHDRAWAL_REQUIRED_MEMO_TOKENS[0],
      currencyCode: 'USD',
      activeNetwork: {
        min: 10,
        network: 'test-network'
      }
    }));

    const { getByTestId } = render(<WithdrawForm />);

    const submitButton = getByTestId('submit-btn');
    submitButton.click();

    const payload = mockOnWithdraw.mock.calls[0][0];

    expect(payload.tag).toEqual('12345');
  });
});
