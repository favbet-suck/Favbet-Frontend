import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Item } from './index';

const MockNavLink = ({ children, to }: { children: ReactNode; to: string }) => (
  <a href={to}>{children}</a>
);

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: ({ children }: { children: ReactNode }) => <>{children}</>
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useGetThemeIcons: jest.fn(),
  COLOR_SCHEME: 'primary',
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getPartnerComponent: jest.fn((Component, __componentName) => Component)
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/Menu/components/Item', () => {
  it('should render Item with params', () => {
    const { container } = render(
      <Item
        item={{
          link: 'test',
          title: 'Test Item',
          isActive: true,
          isExpanded: true,
          items: [{ title: 'Subitem 1' }, { title: 'Subitem 2' }]
        }}
        NavLink={MockNavLink}
        menu={<div>Submenu</div>}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
