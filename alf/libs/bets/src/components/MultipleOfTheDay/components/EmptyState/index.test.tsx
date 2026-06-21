import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { EmptyState } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  AText: () => null
}));

describe('libs/bets/MultipleOfTheDay/EmptyState', () => {
  it('should render EmptyState content', () => {
    const { container } = render(<EmptyState />);

    expect(container).toMatchSnapshot();
  });
});
