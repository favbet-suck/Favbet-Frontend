import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { useComponentConfig } from '@namespace/cms';
import LobbyMenu from './LobbyMenu';

jest.mock('@namespace/cms', () => ({
  __esModule: true,
  useComponentConfig: jest.fn(),
  useGeneralRoutes: () => ({ home: '/home' })
}));

jest.mock('@namespace/i18n', () => ({
  __esModule: true,
  useI18n: () => ({ t: (key: string) => key })
}));

jest.mock('@namespace/router', () => ({
  __esModule: true,
  useHistory: () => ({
    goBack: mockGoBack,
    push: mockPush
  })
}));

jest.mock('@namespace/icons2', () => ({
  __esModule: true,
  Icon: ({ 'data-role': dataRole }: { 'data-role'?: string }) => (
    <button data-testid={dataRole}>Close</button>
  )
}));

jest.mock('../../common/ProfileMenuItem', () => ({
  __esModule: true,
  default: ({
    'data-role': dataRole,
    item
  }: {
    'data-role'?: string;
    item: { title: string };
  }) => <div data-testid={dataRole}>{item.title}</div>
}));

const mockUseComponentConfig = useComponentConfig as jest.Mock;
const mockGoBack = jest.fn();
const mockPush = jest.fn();
const sampleMenuItems = [
  {
    title: 'content.gameslobby.casino',
    image: 'casino.svg',
    imageDark: 'casino_dark.svg',
    action: '/casino'
  },
  {
    title: 'content.gameslobby.live',
    image: 'live.svg',
    imageDark: 'live_dark.svg',
    action: '/live'
  }
];

describe('LobbyMenu', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseComponentConfig.mockReturnValue({
      menuItems: sampleMenuItems,
      isWithBackButton: false,
      backButtonTitle: ''
    });
  });

  it('renders menu items', () => {
    render(<LobbyMenu />);

    expect(screen.getByTestId('lobby-menu-list-item-casino')).toHaveTextContent(
      'content.gameslobby.casino'
    );
    expect(screen.getByTestId('lobby-menu-list-item-live')).toHaveTextContent(
      'content.gameslobby.live'
    );
  });

  it('renders back button and title when isWithBackButton is true', () => {
    mockUseComponentConfig.mockReturnValue({
      menuItems: sampleMenuItems,
      isWithBackButton: true,
      backButtonTitle: 'back.title'
    });
    render(<LobbyMenu />);

    expect(screen.getByTestId('lobby-menu-header-back')).toBeInTheDocument();
    expect(screen.getByText('back.title')).toBeInTheDocument();
  });

  it('calls push when no window.history.state exists on back click', () => {
    mockUseComponentConfig.mockReturnValue({
      menuItems: sampleMenuItems,
      isWithBackButton: true,
      backButtonTitle: 'back.title'
    });
    Object.defineProperty(window, 'history', {
      value: { state: null },
      writable: true
    });

    render(<LobbyMenu />);
    fireEvent.click(screen.getByTestId('lobby-menu-header-back'));

    expect(mockPush).toHaveBeenCalledWith('/home');
    expect(mockGoBack).not.toHaveBeenCalled();
  });

  it('calls goBack when window.history.state exists on back click', () => {
    mockUseComponentConfig.mockReturnValue({
      menuItems: sampleMenuItems,
      isWithBackButton: true,
      backButtonTitle: 'back.title'
    });
    Object.defineProperty(window, 'history', {
      value: { state: { foo: 'bar' } },
      writable: true
    });

    render(<LobbyMenu />);
    fireEvent.click(screen.getByTestId('lobby-menu-header-back'));

    expect(mockGoBack).toHaveBeenCalled();
    expect(mockPush).not.toHaveBeenCalled();
  });
});
