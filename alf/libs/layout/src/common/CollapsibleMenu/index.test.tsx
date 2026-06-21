import { FC } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import CollapsibleMenu from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('../GenericLink', () => ({
  GenericLink: ({ itemTitle }: { itemTitle: string }) => <div>{itemTitle}</div>
}));

describe('CollapsibleMenu', () => {
  const baseProps = {
    title: 'menu.title',
    items: [
      { title: 'About us', link: '/about-us' },
      { title: 'Help', link: '/help', isTargetBlank: true }
    ]
  };

  it('renders collapsed by default', () => {
    render(<CollapsibleMenu {...baseProps} />);

    expect(screen.getByText('menu.title')).toBeInTheDocument();
    expect(screen.queryByText('About us')).not.toBeInTheDocument();
  });

  it('expands on click', () => {
    render(<CollapsibleMenu {...baseProps} />);

    fireEvent.click(screen.getByText('menu.title'));

    expect(screen.getByText('About us')).toBeInTheDocument();
    expect(screen.getByText('Help')).toBeInTheDocument();
  });

  it('renders uncollapsed if isCollapsible is false', () => {
    render(<CollapsibleMenu {...baseProps} isCollapsible={false} />);

    expect(screen.getByText('About us')).toBeInTheDocument();
    expect(screen.getByText('Help')).toBeInTheDocument();
  });

  it('renders with custom TitleComponent', () => {
    const CustomTitle: FC<{
      className?: string;
      title?: string;
    }> = ({ className, title = '' }) => (
      <span className={className}>{`custom: ${title}`}</span>
    );

    render(
      <CollapsibleMenu
        {...baseProps}
        TitleComponent={CustomTitle}
        isCollapsedDefault={false}
      />
    );

    expect(screen.getByText('custom: menu.title')).toBeInTheDocument();
  });

  it('does not collapse when isCollapsible is false', () => {
    render(<CollapsibleMenu {...baseProps} isCollapsible={false} />);

    fireEvent.click(screen.getByText('menu.title'));

    expect(screen.getByText('About us')).toBeInTheDocument();
    expect(screen.getByText('Help')).toBeInTheDocument();
  });
});
