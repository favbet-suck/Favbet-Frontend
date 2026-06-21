import { render } from '@testing-library/react';
import { VIRTUAL_SPORTS_FEED_LOBBY_CATEGORY_ID } from '../../constants';
import { useVirtualSportsStore } from '../../store';
import { VsGameType } from '../../types';
import SportsLobby from './index';

jest.mock('../../store', () => ({
  useVirtualSportsStore: jest.fn()
}));

jest.mock(
  './components/SportsGrid',
  () =>
    ({ sports, isLoaded }: { sports: VsGameType[]; isLoaded: boolean }) => (
      <div
        data-testid="sports-grid"
        data-sports={JSON.stringify(sports)}
        data-is-loaded={isLoaded}
      />
    )
);

describe('SportsLobby Component', () => {
  const mockUseVirtualSportsStore =
    useVirtualSportsStore as unknown as jest.Mock;
  const mockGameId = 'game-1';
  const mockGame = { id: mockGameId, name: 'Mock Game' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders SportsGrid with sports when data is loaded', () => {
    mockUseVirtualSportsStore.mockReturnValue({
      feed: {
        categories: {
          data: {
            [VIRTUAL_SPORTS_FEED_LOBBY_CATEGORY_ID]: { games: [mockGameId] }
          }
        },
        games: {
          data: {
            [mockGameId]: mockGame
          },
          isLoaded: true
        }
      },
      isLoaded: true
    });

    const { getByTestId } = render(<SportsLobby />);

    const sportsGrid = getByTestId('sports-grid');
    const sports = JSON.parse(sportsGrid.getAttribute('data-sports') || '[]');
    expect(sports).toEqual([mockGame]);
    expect(sportsGrid.getAttribute('data-is-loaded')).toBe('true');
  });

  it('renders empty SportsGrid when no sports are available', () => {
    mockUseVirtualSportsStore.mockReturnValue({
      feed: {
        categories: {
          data: {
            [VIRTUAL_SPORTS_FEED_LOBBY_CATEGORY_ID]: { games: [] }
          }
        },
        games: {
          data: {},
          isLoaded: true
        }
      },
      isLoaded: true
    });

    const { getByTestId } = render(<SportsLobby />);

    const sportsGrid = getByTestId('sports-grid');
    const sports = JSON.parse(sportsGrid.getAttribute('data-sports') || '[]');
    expect(sports).toEqual([]);
    expect(sportsGrid.getAttribute('data-is-loaded')).toBe('true');
  });

  it('renders loading state when data is not loaded', () => {
    mockUseVirtualSportsStore.mockReturnValue({
      feed: {
        categories: { data: {} },
        games: { data: {}, isLoaded: false }
      },
      isLoaded: false
    });

    const { getByTestId } = render(<SportsLobby />);

    const sportsGrid = getByTestId('sports-grid');
    expect(sportsGrid.getAttribute('data-is-loaded')).toBe('false');
  });

  it('renders empty SportsGrid when there are no categories', () => {
    mockUseVirtualSportsStore.mockReturnValue({
      feed: {
        categories: { data: {} },
        games: { data: {}, isLoaded: true }
      },
      isLoaded: true
    });

    const { getByTestId } = render(<SportsLobby />);

    const sportsGrid = getByTestId('sports-grid');
    const sports = JSON.parse(sportsGrid.getAttribute('data-sports') || '[]');
    expect(sports).toEqual([]);
    expect(sportsGrid.getAttribute('data-is-loaded')).toBe('true');
  });
});
