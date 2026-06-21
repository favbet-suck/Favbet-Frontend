import { render } from '@testing-library/react';
import { Button } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { PendingDeposit } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Box: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Button: jest.fn(({ children, ...props }: { children: React.ReactNode }) => (
    <button {...props}>{children}</button>
  ))
}));

jest.mock('@namespace/auth', () => ({
  Support: () => <div data-testid="support" />
}));

jest.mock('@namespace/cms', () => ({
  useConfig: () => ({
    config: {
      snippetId: '',
      isShowSupport: false
    }
  }),
  useGeneralRoutes: () => ({
    games: '/games',
    preMatchSport: '/sports'
  })
}));

jest.mock('@namespace/cms', () => ({
  useConfig: jest.fn().mockReturnValue({
    config: {
      snippetId: '',
      isShowSupport: false
    }
  }),
  useGeneralRoutes: jest.fn().mockReturnValue({
    games: '/casino',
    preMatchSport: '/sports'
  })
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedLink: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => <div data-testid="icon" />,
  Image: () => <div data-testid="image" />
}));

jest.mock('@namespace/snippets', () => ({
  HTMLSnippet: ({ snippetId }: { snippetId: string }) => (
    <div data-testid="snippet">{snippetId}</div>
  )
}));

jest.mock('../../hooks', () => ({
  useGoPrevPageBeforeDep: () => jest.fn()
}));

describe('PendingDeposit', () => {
  it('should render pending deposit info text', () => {
    const { getByText } = render(<PendingDeposit id="test" />);

    expect(getByText('web.deposit.pending.info')).toBeInTheDocument();
  });

  it('should render casino button with correct text', () => {
    const { getByText } = render(<PendingDeposit id="test" />);

    expect(getByText('web.deposit.success.casino')).toBeInTheDocument();
  });

  it('casino button should have xl size', () => {
    render(<PendingDeposit id="test" />);

    expect(Button).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        size: 'xl'
      }),
      undefined
    );
  });

  it('should render sports button with correct text', () => {
    const { getByText } = render(<PendingDeposit id="test" />);

    expect(getByText('web.deposit.success.sport')).toBeInTheDocument();
  });

  it('sports button should have xl size', () => {
    render(<PendingDeposit id="test" />);

    expect(Button).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        size: 'xl'
      }),
      undefined
    );
  });

  it('should render close icon', () => {
    const { getByTestId } = render(<PendingDeposit id="test" />);

    expect(getByTestId('icon')).toBeInTheDocument();
  });

  it('should render pending image', () => {
    const { getByTestId } = render(<PendingDeposit id="test" />);

    expect(getByTestId('image')).toBeInTheDocument();
  });

  it('should render support component when isShowSupport is true', () => {
    (useConfig as jest.Mock).mockReturnValue({
      config: {
        snippetId: '',
        isShowSupport: true
      }
    });

    const { getByTestId } = render(<PendingDeposit id="test" />);

    expect(getByTestId('support')).toBeInTheDocument();
  });

  it('should render HTMLSnippet when snippetId is provided', () => {
    (useConfig as jest.Mock).mockReturnValue({
      config: {
        snippetId: 'test-snippet',
        isShowSupport: false
      }
    });

    const { getByTestId } = render(<PendingDeposit id="test" />);

    expect(getByTestId('snippet')).toBeInTheDocument();
  });
});
