import { fireEvent, render, screen } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { VsGameType } from '../../../../types';
import SportsGridItem from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [
    { elementsConfig: {} },
    { SET_LANG_TRANSLATIONS: jest.fn() }
  ])
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({ replace: jest.fn() })
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true,
    isMobile: false
  }))
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext',
  useGeneralRoutes: () => ({ virtualSportsFrame: '' })
}));

jest.mock('@namespace/themes', () => ({
  ...jest.requireActual('@namespace/themes'),
  useGetThemeConfig: () => ({})
}));

describe('SportsGridItem', () => {
  const mockUseDeviceStore = useDeviceStore as unknown as jest.Mock;
  const mockPush = jest.fn();
  const category: VsGameType = {
    categoryId: 'category-1',
    categoryName: 'Mock Category',
    provider: 'mockProvider',
    lobbyImage: '/images/virtualSports/category-1.png',
    gameCode: 'mock-game',
    launchGameId: 'launch-1',
    hasDemoSupport: true,
    isFrame: false,
    gameId: 'game-1'
  };

  it('renders correctly with given props', () => {
    render(<SportsGridItem category={category} />);

    const image = screen.getByAltText('Mock Category');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', category.lobbyImage);
    expect(screen.getByText('Mock Category')).toBeInTheDocument();
  });

  it('shows the play button on mouse over for desktop', () => {
    mockUseDeviceStore.mockReturnValue({
      isDesktop: true,
      isMobile: false
    });

    render(<SportsGridItem category={category} />);

    const sportsGridItem = screen.getByAltText('Mock Category');
    fireEvent.mouseOver(sportsGridItem);

    expect(screen.getByTestId('play-now-button-wrapper')).toBeInTheDocument();
  });

  it('does not show the play button on mouse over for mobile', () => {
    mockUseDeviceStore.mockReturnValue({
      isDesktop: false,
      isMobile: true
    });

    render(<SportsGridItem category={category} />);

    const sportsGridItem = screen.getByAltText('Mock Category');
    fireEvent.mouseOver(sportsGridItem);

    expect(screen.queryByText('virtualSports.playNow')).not.toBeInTheDocument();
  });

  it('does not navigate to the link on click if desktop', () => {
    mockUseDeviceStore.mockReturnValueOnce({
      isDesktop: true,
      isMobile: false
    });

    render(<SportsGridItem category={category} />);

    const sportsGridItem = screen.getByAltText('Mock Category');
    fireEvent.click(sportsGridItem);

    expect(mockPush).not.toHaveBeenCalled();
  });

  it('changes loader state on image load', () => {
    const { getByAltText } = render(<SportsGridItem category={category} />);

    const image = getByAltText('Mock Category');
    fireEvent.load(image);

    expect(image).toHaveClass('show');
  });
});
