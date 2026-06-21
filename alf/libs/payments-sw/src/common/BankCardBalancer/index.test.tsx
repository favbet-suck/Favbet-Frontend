import { render } from '@testing-library/react';
import { BankCardBalancer } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [
    { componentsConfig: {} },
    {
      SET_LANG_TRANSLATIONS: jest.fn()
    }
  ])
}));

jest.mock('../../hooks', () => ({
  useGetBCConfig: jest.fn().mockReturnValue({
    config: null,
    isBCConfigLoaded: false
  })
}));

jest.mock('@alf/uikit', () => ({
  Overlay: () => <div data-testid="loading-overlay" />
}));

jest.mock('@namespace/common', () => ({
  CommonLoader: () => <div />
}));

jest.mock('../../components/Deposit/PaymentForms/Epay', () => ({
  EpayDepositForm: () => <div />
}));

jest.mock('../../components/Withdraw/PaymentForms/Epay', () => ({
  EpayWithdrawForm: () => <div />
}));

jest.mock('../DynamicBCFormLoader', () => ({
  DynamicBCFormLoader: () => <div />
}));

describe('payments-sw/src/common/BankCardBalancer', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('if BCConfig not loaded should render loading overlay', () => {
    const onDepositMock = jest.fn((props) => props);
    const { getByTestId } = render(
      <BankCardBalancer
        isCreatingTransaction={false}
        shouldShowAmountCurrency={false}
        onDeposit={onDepositMock}
      />
    );

    const loadingOverlay = getByTestId('loading-overlay');

    expect(loadingOverlay).toBeInTheDocument();
  });
});
