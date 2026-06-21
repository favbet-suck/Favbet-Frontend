import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { BetName } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Box: ({ children, ...props }: { children: ReactNode }) => (
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    <div data-role={props['data-role']}>{children}</div>
  )
}));

describe('libs/bets/common/BetName', () => {
  it('should render outcome-live-status', () => {
    const { container } = render(<BetName live={true} />);
    const result = container.querySelector('[data-role="outcome-live-status"]');

    expect(result).toBeInTheDocument();
  });

  it('should render outcome-live-status', () => {
    const { container } = render(<BetName />);
    const result = container.querySelector('[data-role="outcome-live-status"]');

    expect(result).not.toBeInTheDocument();
  });
});
