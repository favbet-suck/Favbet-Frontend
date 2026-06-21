import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { List } from './index';

interface LocalizedNavLinkProps {
  children: ReactNode;
  onClick?: () => void;
}

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedNavLink: ({ children, onClick }: LocalizedNavLinkProps) => (
    <button onClick={onClick}>{children}</button>
  )
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((fn) => fn)
}));

describe('@alf-uikit/src/components/List', () => {
  it('should render List with default params', () => {
    const { container } = render(
      <List
        items={[]}
        LocalizedNavLink={({ children, onClick }) => (
          <button onClick={onClick}>{children}</button>
        )}
      />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render List with items', () => {
    const { container } = render(
      <List
        items={[
          {
            id: 1,
            link: 'test-link',
            title: 'Test Item',
            Icon: <span>🏠</span>,
            count: 5,
            isPinned: true,
            tag: 'New',
            tagColor: 'green',
            logoUrl: ''
          }
        ]}
        LocalizedNavLink={({ children, to }) => <a href={to}>{children}</a>}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
