import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useComponentConfig, useOtherSettings } from '@namespace/cms';
import { TransactionsHistory } from './index';
import TransactionsHistoryTable from './TransactionsHistoryTable';

jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn(),
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({
    push: jest.fn()
  })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  useLocation: () => ({
    pathname: '/test'
  })
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: jest.fn().mockReturnValue({}),
  useGetThemeConfig: jest.fn().mockReturnValue({}),
  getThemesComponent: jest.fn().mockReturnValue(null),
  getThemesHook: jest.fn().mockReturnValue(null),
  getPartnerComponent: jest.fn(),
  ELEMENT_NAMES: {
    NOTIFICATION_BODY: 'NOTIFICATION_BODY'
  }
}));

jest.mock('../../hooks/useTransactionHistory', () => ({
  useTransactionHistory: () => ({
    data: [
      {
        amount: '409'
      }
    ],
    isFetching: false,
    isFetchingError: false,
    page: 1,
    totalPages: 1,
    resetHistory: jest.fn(),
    dataType: 'deposit',
    requestHistory: jest.fn(),
    setAppliedFilterData: jest.fn()
  })
}));

jest.mock('../../hooks/useTransactionsFilter', () => ({
  useTransactionsFilter: () => ({
    getFieldsConfig: jest.fn(),
    filter: {},
    setFilter: jest.fn()
  })
}));

jest.mock('./TransactionsHistoryTable', () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(() => <div />)
}));

jest.mock('@namespace/common', () => ({
  FILTER_URL_USE_TYPE: {},
  Filter: () => <div />,
  NoData: () => <div />,
  lazyComponent: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SkeletTable: () => <div />
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: () => <div />
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isMobile: false
  }))
}));

describe('TransactionsHistory', () => {
  it('should include receipt field when receiptOnTransactionHistoryEnabled is true', () => {
    useComponentConfig.mockReturnValue({
      dataFields: ['date', 'amount', 'receipt'],
      transactionHistory: {},
      type: 'deposit'
    });

    useOtherSettings.mockReturnValue({
      payments: {
        receiptOnTransactionHistoryEnabled: true
      }
    });

    render(<TransactionsHistory />);

    expect(TransactionsHistoryTable).toHaveBeenCalledWith(
      expect.objectContaining({
        dataFields: ['date', 'amount', 'receipt']
      }),
      undefined
    );
  });

  it('should exclude receipt field when receiptOnTransactionHistoryEnabled is false', () => {
    useComponentConfig.mockReturnValue({
      dataFields: ['date', 'amount', 'receipt'],
      transactionHistory: {},
      type: 'deposit'
    });

    useOtherSettings.mockReturnValue({
      payments: {
        receiptOnTransactionHistoryEnabled: false
      }
    });

    render(<TransactionsHistory />);

    expect(TransactionsHistoryTable).toHaveBeenCalledWith(
      expect.objectContaining({
        dataFields: ['date', 'amount']
      }),
      undefined
    );
  });
});
