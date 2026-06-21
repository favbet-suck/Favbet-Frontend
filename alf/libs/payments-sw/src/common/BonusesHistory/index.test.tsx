import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useComponentConfig } from '@namespace/cms';
import BonusesHistoryTable from './BonusesHistoryTable';
import { BonusesHistory } from './index';

jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn()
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

jest.mock('../../utils/history', () => ({
  formatData: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: jest.fn().mockReturnValue({}),
  useGetThemeConfig: jest.fn().mockReturnValue({}),
  getThemesComponent: jest.fn().mockReturnValue(null),
  getThemesHook: jest.fn(),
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
    dataType: 'bonus',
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

jest.mock('./BonusesHistoryTable', () => ({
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

describe('BonusesHistory', () => {
  it('should pass dataFields to BonusesHistoryTable', () => {
    useComponentConfig.mockReturnValue({
      dataFields: ['date', 'amount', 'type'],
      bonusesHistory: {},
      type: 'bonus'
    });

    render(<BonusesHistory />);

    expect(BonusesHistoryTable).toHaveBeenCalledWith(
      expect.objectContaining({
        dataFields: ['date', 'amount', 'type']
      }),
      undefined
    );
  });
});
