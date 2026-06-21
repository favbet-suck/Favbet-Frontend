import { render } from '@testing-library/react';
import { useConfig } from '@namespace/cms';
import { useLoadIsPasswordDefined } from '@namespace/user';
import PageSubmenu from './PageSubmenu';

jest.mock('@namespace/user', () => ({
  useLoadIsPasswordDefined: jest
    .fn()
    .mockReturnValue({ isPasswordDefined: true })
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn().mockReturnValue({
    pathname: ''
  }),
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn()
  }),
  LocalizedNavLink: ({ children }) => <div>{children}</div>
}));

jest.mock('@namespace/cms', () => ({
  useConfig: jest.fn().mockReturnValue({
    config: {
      accountStatuses: {
        isBonusHunter: false
      },
      pageName: 'balance',
      officeMenu: [{ title: 'item1' }, { title: 'item2' }]
    }
  }),
  useOtherSettings: jest.fn().mockReturnValue({
    payments: {
      balanceTabs: [{ title: 'tab1' }, { title: 'tab2' }]
    }
  })
}));

jest.mock('@namespace/responsible-gambling/src/hooks/useLimits', () => ({
  __esModule: true,
  default: jest.fn().mockReturnValue([])
}));

jest.mock('../../hooks', () => ({
  useStatuses: jest.fn().mockReturnValue({
    documentStatusFormatStatus: 'NOT_VERIFIED'
  })
}));

jest.mock('@alf/uikit', () => ({
  Tabs: ({ list }) => (
    <>
      {list.map((item) => (
        <span key={item.title}>{item.title}</span>
      ))}
    </>
  )
}));

describe('@account/src/components/PageSubmenu', () => {
  it('should render tabs based on payments config for "balance" page', () => {
    const { getByText } = render(<PageSubmenu id="" />);
    const expected = getByText('tab1');

    expect(expected).toBeInTheDocument();
  });
  it('should render tabs based on page config', () => {
    useConfig.mockReturnValue({
      config: {
        accountStatuses: {
          isBonusHunter: false
        },
        officeMenu: [{ title: 'item1' }, { title: 'item2' }]
      }
    });
    const { getByText } = render(<PageSubmenu id="" />);
    const expected = getByText('item1');

    expect(expected).toBeInTheDocument();
  });

  it('should render change password tab when password is defined', () => {
    useConfig.mockReturnValue({
      config: {
        officeMenu: [{ title: 'item1' }, { title: 'changePassword' }]
      }
    });

    useLoadIsPasswordDefined.mockReturnValue({ isPasswordDefined: true });

    const { getByText } = render(<PageSubmenu id="" />);
    const expected = getByText('changePassword');

    expect(expected).toBeInTheDocument();
  });

  it('should not render change password tab when password is not defined', () => {
    useConfig.mockReturnValue({
      config: {
        officeMenu: [{ title: 'item1' }, { title: 'changePassword' }]
      }
    });

    useLoadIsPasswordDefined.mockReturnValue({ isPasswordDefined: false });

    const { queryByText } = render(<PageSubmenu id="" />);
    const notExpected = queryByText((content) => {
      return content.includes('changePassword');
    });

    expect(notExpected).not.toBeInTheDocument();
  });
});
