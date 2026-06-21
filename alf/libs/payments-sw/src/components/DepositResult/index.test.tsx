import type { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import { RedirectMethods } from '../../constants/redirectMethods';
import { usePaymentsStore } from '../../store';
import { DepositResult } from './index';

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('../../store', () => ({
  usePaymentsStore: jest.fn(),
  STORE_PROPS: {
    RESULT_DEPOSIT_DATA: 'RESULT_DEPOSIT_DATA'
  }
}));

jest.mock('@namespace/analytics', () => ({
  logAction: jest.fn(),
  logPostConversionTracking: jest.fn(),
  LOG_ACTIONS: {
    DEPOSIT_REDIRECT: 'DEPOSIT_REDIRECT',
    POST_DEPOSIT: 'POST_DEPOSIT'
  }
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useCallback: jest.fn().mockImplementation((cb) => cb),
  useEffect: jest.fn().mockImplementation((cb) => cb())
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Iframe: () => <div />,
  Overlay: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(),
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  CommonLoader: () => <div />
}));

jest.mock('../../common/PaymentSystemResultForm', () => ({
  PaymentSystemResultForm: () => (
    <div data-testid="payment-system-result-form" />
  )
}));

jest.mock('../../common/PaymentSystemResultFormIframe', () => ({
  PaymentSystemResultFormIframe: () => (
    <div data-testid="payment-system-result-form-iframe" />
  )
}));

jest.mock('../../common/QRCodeDepositResult', () => ({
  QRCodeDepositResult: () => <div data-testid="qr-code-deposit-result" />
}));

jest.mock('./components/TransactionResultIframe', () => ({
  TransactionResultIframe: () => <div data-testid="transaction-result-iframe" />
}));

describe('DepositResult Component', () => {
  const apiRedirectUrl = 'https://example.com';
  const depositUrl = '/deposit';

  let replaceMock: jest.Mock;
  let locationReplaceMock: jest.Mock;

  beforeEach(() => {
    replaceMock = jest.fn();
    locationReplaceMock = jest.fn();

    (useHistory as jest.Mock).mockReturnValue({
      replace: replaceMock
    });

    (useGeneralRoutes as jest.Mock).mockReturnValue({
      deposit: depositUrl
    });

    (useOtherSettings as jest.Mock).mockReturnValue({
      postConversionType: 'postConversionType'
    });

    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      redirectMethod: RedirectMethods.RedirectUrl,
      apiRedirectUrl,
      response: {},
      operationId: '12345'
    });

    Object.defineProperty(window, 'location', {
      writable: true,
      value: { replace: locationReplaceMock }
    });

    jest.clearAllMocks();
  });

  it('should redirect to deposit page if resultDepositData is null', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(null);

    render(<DepositResult />);

    expect(replaceMock).toHaveBeenCalledWith(depositUrl);
  });

  it('should redirect to deposit page with depositResult parameter if depositResult is provided', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      depositResult: 'success'
    });

    render(<DepositResult />);

    expect(replaceMock).toHaveBeenCalledWith(
      `${depositUrl}?depositResult=success`
    );
  });

  it('should handle RedirectIframe method', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      redirectMethod: RedirectMethods.RedirectIframe,
      apiRedirectUrl
    });

    const { getByTestId } = render(<DepositResult />);
    expect(getByTestId('transaction-result-iframe')).toBeTruthy();
  });

  it('should handle FormIframe method', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      redirectMethod: RedirectMethods.FormIframe,
      apiRedirectUrl,
      response: { field1: 'value1' }
    });

    const { getByTestId } = render(<DepositResult />);
    expect(getByTestId('payment-system-result-form-iframe')).toBeTruthy();
  });

  it('should handle RedirectUrl method with query params', () => {
    const queryParams = 'param1=value1&param2=value2';

    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      redirectMethod: RedirectMethods.RedirectUrl,
      apiRedirectUrl,
      responseQuery: queryParams
    });

    render(<DepositResult />);
    expect(locationReplaceMock).toHaveBeenCalledWith(
      `${apiRedirectUrl}?${queryParams}`
    );
  });

  it('should handle RedirectUrl method with string formData', () => {
    const formData = 'param1=value1&param2=value2';

    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      redirectMethod: RedirectMethods.RedirectUrl,
      apiRedirectUrl,
      response: formData
    });

    render(<DepositResult />);

    expect(locationReplaceMock).toHaveBeenCalledWith(
      `${apiRedirectUrl}?${formData}`
    );
  });

  it('should handle Redirect3ds method with null formData values', () => {
    const formData = { key1: null, key2: 'null' };

    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      redirectMethod: RedirectMethods.Redirect3ds,
      apiRedirectUrl,
      response: formData
    });

    render(<DepositResult />);
    expect(locationReplaceMock).toHaveBeenCalledWith(apiRedirectUrl);
  });

  it('should handle Redirect3ds method with non-null formData values', () => {
    const formData = { key1: 'value1', key2: 'value2' };

    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      redirectMethod: RedirectMethods.Redirect3ds,
      apiRedirectUrl,
      response: formData
    });

    const { getByTestId } = render(<DepositResult />);
    expect(getByTestId('payment-system-result-form')).toBeTruthy();
  });

  it('should handle RedirectForm method', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      redirectMethod: RedirectMethods.RedirectForm,
      apiRedirectUrl,
      response: { field1: 'value1' }
    });

    const { getByTestId } = render(<DepositResult />);
    expect(getByTestId('payment-system-result-form')).toBeTruthy();
  });

  it('should handle redirect_qr_code method', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      redirectMethod: 'redirect_qr_code',
      apiRedirectUrl,
      response: { field1: 'value1' },
      operationId: '12345'
    });

    const { getByTestId } = render(<DepositResult />);

    expect(getByTestId('qr-code-deposit-result')).toBeTruthy();
  });

  it('should redirect to deposit page if redirectMethod is not defined', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      redirectMethod: undefined,
      apiRedirectUrl
    });

    render(<DepositResult />);

    expect(replaceMock).toHaveBeenCalledWith(depositUrl);
  });

  it('should redirect to deposit page when redirect method is redirect_none and response does not have depositResult', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      error: 'no',
      errorCode: '',
      response: {
        code: 'accounting_success_6'
      },
      responseQuery: 'code=accounting_success_6',
      operationId: 123456789,
      apiRedirect_url: '',
      redirectMethod: RedirectMethods.RedirectNone,
      redirectMethodNew: RedirectMethods.RedirectNone
    });

    render(<DepositResult />);

    expect(replaceMock).toHaveBeenCalledWith(depositUrl);
  });

  it('should redirect to deposit page with proper status when redirect method is redirect_none and response has depositResult', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      error: 'no',
      errorCode: '',
      response: {
        code: 'accounting_success_6'
      },
      responseQuery: 'code=accounting_success_6',
      operationId: 123456789,
      apiRedirect_url: '',
      redirectMethod: RedirectMethods.RedirectNone,
      redirectMethodNew: RedirectMethods.RedirectNone,
      depositResult: 'success'
    });

    render(<DepositResult />);

    expect(replaceMock).toHaveBeenCalledWith(
      `${depositUrl}?depositResult=success`
    );
  });
});
