import '@testing-library/jest-dom';

import React from 'react';
import { render, screen } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import { PromotionsWidget } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedRedirect: ({ to }: { to: string }) => (
    <div data-testid="redirect">{to}</div>
  )
}));

jest.mock('@namespace/user/src/store', () => {
  const actual = jest.requireActual('@namespace/user/src/store');

  return {
    ...actual,
    useUserInfoLoaded: jest.fn(() => {
      const state = actual.useUserStore.getState();

      return {
        userInfoLoaded: state.userInfoLoaded,
        isLoggedIn: Boolean(state.id)
      };
    })
  };
});

const mockedUseGeneralRoutes = useGeneralRoutes as jest.MockedFunction<
  typeof useGeneralRoutes
>;

describe('PromotionsWidget', () => {
  const mockRoutes = {
    promotions: '/promotions'
  };

  const mockUserBase = {
    id: undefined,
    userInfoLoaded: false
  };

  const mockUserNotLoggedInLoaded = {
    ...mockUserBase,
    id: undefined,
    userInfoLoaded: true
  };

  const mockUserNotLoggedInNotLoaded = {
    ...mockUserBase,
    id: undefined,
    userInfoLoaded: false
  };

  const mockUserLoggedInLoaded = {
    ...mockUserBase,
    userInfoLoaded: true,
    id: 123
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockedUseGeneralRoutes.mockReturnValue(mockRoutes);

    useUserStore.setState(mockUserBase);
  });

  it('renders LocalizedRedirect when userInfoLoaded is true and user is not logged in', () => {
    useUserStore.setState(mockUserNotLoggedInLoaded);

    render(<PromotionsWidget />);

    const redirect = screen.getByTestId('redirect');
    expect(redirect).toBeInTheDocument();
    expect(redirect).toHaveTextContent('/promotions');
  });

  it('renders nothing when userInfoLoaded is false', () => {
    useUserStore.setState(mockUserNotLoggedInNotLoaded);

    const { container } = render(<PromotionsWidget />);

    expect(container.firstChild).toBeNull();
  });

  it('renders nothing when user is logged in', () => {
    useUserStore.setState(mockUserLoggedInLoaded);

    const { container } = render(<PromotionsWidget />);

    expect(container.firstChild).toBeNull();
  });
});
