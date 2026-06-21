import { fireEvent, render, screen } from '@testing-library/react';
import { USER_ROLES } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import { CollapsedSeoSnippet } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/snippets/src/hooks/useSnippetById');

jest.mock('@namespace/snippets', () => ({
  HTMLSnippet: ({ snippetId }: { snippetId: string }) => (
    <div>Snippet content: {snippetId}</div>
  )
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  IS_PRERENDER: false
}));

const mockUseSnippetById = jest.requireMock(
  '@namespace/snippets/src/hooks/useSnippetById'
).useSnippetById as jest.Mock;

describe('CollapsedSeoSnippet', () => {
  beforeEach(() => {
    useUserStore.setState({ role: USER_ROLES.GUEST });
  });

  it('should render snippet with collapsed button', () => {
    mockUseSnippetById.mockReturnValue(true);

    render(<CollapsedSeoSnippet snippetId="seo-snippet-id" />);

    expect(
      screen.getByText('Snippet content: seo-snippet-id')
    ).toBeInTheDocument();
    expect(
      screen.getByText('web.seoBlock.button.collapsed')
    ).toBeInTheDocument();
  });

  it('should expand content on button click', () => {
    mockUseSnippetById.mockReturnValue(true);

    render(<CollapsedSeoSnippet snippetId="seo-snippet-id" />);
    fireEvent.click(screen.getByRole('button'));

    expect(
      screen.getByText('web.seoBlock.button.expanded')
    ).toBeInTheDocument();
  });

  it('should return null if user is logged in', () => {
    useUserStore.setState({ role: USER_ROLES.USER });
    mockUseSnippetById.mockReturnValue(true);

    const { container } = render(
      <CollapsedSeoSnippet snippetId="seo-snippet-id" />
    );
    expect(container.firstChild).toBeNull();
  });

  it('should return null if snippet not found', () => {
    mockUseSnippetById.mockReturnValue(false);

    const { container } = render(<CollapsedSeoSnippet snippetId="test" />);
    expect(container.firstChild).toBeNull();
  });
});
