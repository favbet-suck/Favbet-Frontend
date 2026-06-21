import React from 'react';
import { render, screen } from '@testing-library/react';
import { PromotionsCategories } from './index';

type PromotionsCategoriesProps = React.ComponentProps<
  typeof PromotionsCategories
>;

const makeEnabledTypes = (items: string[]) =>
  items as unknown as PromotionsCategoriesProps['enabledTypes'];

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    className
  }: {
    children: React.ReactNode;
    className?: string;
  }) => (
    <div data-testid="box" data-class={className}>
      {children}
    </div>
  ),
  AText: ({ children }: { children: React.ReactNode }) => (
    <span>{children}</span>
  )
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedLink: ({
    children,
    to,
    replace,
    className,
    'data-role': dataRole
  }: {
    children: React.ReactNode;
    to: string;
    replace?: boolean;
    className?: string;
    'data-role'?: string;
  }) => (
    <a
      data-testid={dataRole}
      data-role={dataRole}
      href={to || '#'}
      data-replace={String(Boolean(replace))}
      data-class={className}
    >
      {children}
    </a>
  ),
  useI18n: () => ({
    t: (key: string) => key
  }),
  useLocation: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    promotions: '/promotions'
  })
}));

jest.mock('./index.module.css', () => ({
  categoriesWrapper: 'categoriesWrapper',
  filtersContainerItem: 'filtersContainerItem',
  filtersContainerItemActive: 'filtersContainerItemActive',
  categoryTxtWrapper: 'categoryTxtWrapper'
}));

const mockUseLocation = (
  jest.requireMock('@namespace/i18n') as unknown as {
    useLocation: jest.Mock;
  }
).useLocation;

describe('PromotionsCategories', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseLocation.mockReturnValue({ pathname: '/promotions/promotions/all' });
  });

  it('should render categories with correct titles', () => {
    render(
      <PromotionsCategories
        enabledTypes={makeEnabledTypes(['promotions', 'bonuses'])}
        className=""
      />
    );

    expect(
      screen.getByTestId('promotions-category-promotions')
    ).toHaveTextContent('web.promotions.lobby.title');

    expect(screen.getByTestId('promotions-category-bonuses')).toHaveTextContent(
      'web.bonuses.lobby.title'
    );
  });

  it('should build correct links and set replace=true', () => {
    render(
      <PromotionsCategories
        enabledTypes={makeEnabledTypes(['tournaments'])}
        className=""
      />
    );

    const link = screen.getByTestId('promotions-category-tournaments');
    expect(link).toHaveAttribute('href', '/promotions/tournaments/all');
    expect(link).toHaveAttribute('data-replace', 'true');
  });

  it('should set active class when pathname includes category', () => {
    mockUseLocation.mockReturnValue({ pathname: '/promotions/bonuses/all' });

    render(
      <PromotionsCategories
        enabledTypes={makeEnabledTypes(['promotions', 'bonuses'])}
        className=""
      />
    );

    expect(screen.getByTestId('promotions-category-bonuses')).toHaveAttribute(
      'data-class',
      expect.stringContaining('filtersContainerItemActive')
    );

    expect(
      screen.getByTestId('promotions-category-promotions')
    ).toHaveAttribute(
      'data-class',
      expect.stringContaining('filtersContainerItemActive')
    );
  });
});
