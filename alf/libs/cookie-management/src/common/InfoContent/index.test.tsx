import { PropsWithChildren } from 'react';
import { render, screen } from '@testing-library/react';
import { InfoContent } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children, ...props }: PropsWithChildren) => (
    <span {...props}>{children}</span>
  ),
  Box: ({ children, ...props }: PropsWithChildren) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    cookieDeclaration: '/cookie-declaration'
  })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({
    push: jest.fn()
  })
}));

jest.mock('../../store', () => ({
  cookieManagementActions: {
    SET_SHOW_DECLARATION: jest.fn()
  }
}));

describe('cookie-management/common/InfoContent', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders all info blocks', () => {
    render(<InfoContent />);

    expect(screen.getByTestId('info-block-info1')).toBeInTheDocument();
    expect(screen.getByTestId('info-block-info2')).toBeInTheDocument();
    expect(screen.getByTestId('info-block-info3')).toBeInTheDocument();
    expect(screen.getByTestId('info-block-info4')).toBeInTheDocument();
    expect(screen.getByTestId('info-block-5')).toBeInTheDocument();
  });

  it('renders cookie declaration link', () => {
    render(<InfoContent />);

    expect(screen.getByTestId('cookie-declaration-link')).toBeInTheDocument();
    expect(screen.getByTestId('cookie-declaration-link')).toBeInTheDocument();
  });
});
