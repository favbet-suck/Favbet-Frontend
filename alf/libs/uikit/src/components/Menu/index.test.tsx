import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Menu } from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: ({ children }: { children: ReactNode }) => <>{children}</>
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/Menu', () => {
  const MockNavLink = ({
    children,
    to
  }: {
    children: ReactNode;
    to: string;
  }) => <a href={to}>{children}</a>;

  it('should render Menu with default params', () => {
    const { container } = render(<Menu NavLink={MockNavLink} />);
    expect(container).toMatchSnapshot();
  });

  it('should render Menu with empty items', () => {
    const { container } = render(
      <Menu isTop={true} items={[]} NavLink={MockNavLink} />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render Menu with items', () => {
    const { container } = render(
      <Menu
        isTop={true}
        items={[
          {
            link: 'test',
            iKey: 'test',
            title: 'test',
            items: []
          }
        ]}
        NavLink={MockNavLink}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
