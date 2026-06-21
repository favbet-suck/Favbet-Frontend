import React from 'react';
import { render, screen } from '@testing-library/react';
import {
  gamesPlaceholder,
  SimpleGamesList,
  useGetFeedName
} from '@namespace/games';
import { usePromotionGames } from '../../hooks';
import { useGetActualServiceUrl } from './utils/useGetActualServiceUrl';
import { usePromotionGamesResolvedCategory } from './utils/usePromotionGamesResolvedCategory';
import { PromotionGamesSection } from './index';

const mockUsePromotionGames = usePromotionGames as unknown as jest.Mock;
const mockUseGetFeedName = useGetFeedName as unknown as jest.Mock;
const mockUseGetActualServiceUrl =
  useGetActualServiceUrl as unknown as jest.Mock;
const mockUsePromotionGamesResolvedCategory =
  usePromotionGamesResolvedCategory as unknown as jest.Mock;

const mockOnShowAllGames = jest.fn();

jest.mock('@alf/uikit', () => ({
  Box: jest.fn(
    ({
      children,
      className,
      'data-role': dataRole
    }: {
      children: React.ReactNode;
      className?: string;
      'data-role'?: string;
    }) => (
      <div className={className} data-role={dataRole}>
        {children}
      </div>
    )
  ),
  AText: jest.fn(
    ({
      children,
      className,
      'data-role': dataRole
    }: {
      children: React.ReactNode;
      className?: string;
      'data-role'?: string;
    }) => (
      <span className={className} data-role={dataRole}>
        {children}
      </span>
    )
  )
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/games', () => ({
  gamesPlaceholder: [{ id: 'ph-1' }],
  useGetFeedName: jest.fn(),
  SimpleGamesList: jest.fn(
    ({
      showMoreUrl,
      serviceUrl,
      gameBackTo,
      isLoading
    }: {
      showMoreUrl: string;
      serviceUrl: string;
      gameBackTo: string;
      isLoading: boolean;
    }) => (
      <div
        data-testid="simple-games-list"
        data-showmore={showMoreUrl}
        data-serviceurl={serviceUrl}
        data-gamebackto={gameBackTo}
        data-loading={String(isLoading)}
      />
    )
  )
}));

jest.mock('../../hooks', () => ({
  usePromotionGames: jest.fn()
}));

jest.mock('./utils/useGetActualServiceUrl', () => ({
  useGetActualServiceUrl: jest.fn()
}));

jest.mock('./utils/usePromotionGamesResolvedCategory', () => ({
  usePromotionGamesResolvedCategory: jest.fn()
}));

describe('PromotionGamesSection', () => {
  const defaultProps = {
    segmentedFeeds: [],
    actionLink: '/action',
    serviceUrl: 'https://service',
    promoLink: '/promo',
    defaultFeed: 'df',
    defaultFeedCategory: 'cat'
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseGetFeedName.mockReturnValue('feed-1');
    mockUsePromotionGamesResolvedCategory.mockReturnValue('resolved-cat');
    mockUseGetActualServiceUrl.mockReturnValue('https://actual-service');
    mockUsePromotionGames.mockReturnValue({
      onShowAllGames: mockOnShowAllGames,
      isLoaded: false,
      games: [{ id: 'g-1' }],
      isLoading: false
    });
  });

  it('should render title and wrapper when not empty', () => {
    render(<PromotionGamesSection {...defaultProps} />);

    expect(screen.getByText('web.tournaments.games.title')).toBeInTheDocument();
    expect(screen.getByTestId('simple-games-list')).toBeInTheDocument();
  });

  it('should return null when loaded and games list is empty', () => {
    mockUsePromotionGames.mockReturnValue({
      onShowAllGames: mockOnShowAllGames,
      isLoaded: true,
      games: [],
      isLoading: false
    });

    const { container } = render(<PromotionGamesSection {...defaultProps} />);

    expect(container.firstChild).toBeNull();
  });

  it('should pass placeholder games when not loaded', () => {
    mockUsePromotionGames.mockReturnValue({
      onShowAllGames: mockOnShowAllGames,
      isLoaded: false,
      games: [{ id: 'g-1' }],
      isLoading: true
    });

    render(<PromotionGamesSection {...defaultProps} />);

    const lastCall = (SimpleGamesList as unknown as jest.Mock).mock.calls.at(
      -1
    );

    expect(lastCall?.[0]).toEqual(
      expect.objectContaining({
        games: gamesPlaceholder
      })
    );
  });

  it('should pass real games when loaded', () => {
    const realGames = [{ id: 'g-10' }, { id: 'g-11' }];

    mockUsePromotionGames.mockReturnValue({
      onShowAllGames: mockOnShowAllGames,
      isLoaded: true,
      games: realGames,
      isLoading: false
    });

    render(<PromotionGamesSection {...defaultProps} />);

    const lastCall = (SimpleGamesList as unknown as jest.Mock).mock.calls.at(
      -1
    );

    expect(lastCall?.[0]).toEqual(
      expect.objectContaining({
        games: realGames
      })
    );
  });

  it('should call usePromotionGames with resolved feedName, limit and category', () => {
    mockUseGetFeedName.mockReturnValue('feed-x');
    mockUsePromotionGamesResolvedCategory.mockReturnValue('cat-x');

    render(<PromotionGamesSection {...defaultProps} />);

    expect(usePromotionGames).toHaveBeenCalledWith(
      expect.objectContaining({
        feedNames: 'feed-x',
        limit: 60,
        feedCategory: 'cat-x'
      })
    );
  });

  it('should pass urls and callbacks to SimpleGamesList', () => {
    mockUseGetActualServiceUrl.mockReturnValue('https://actual-2');
    mockUsePromotionGames.mockReturnValue({
      onShowAllGames: mockOnShowAllGames,
      isLoaded: true,
      games: [{ id: 'g-1' }],
      isLoading: true
    });

    render(<PromotionGamesSection {...defaultProps} actionLink="" />);

    const lastCall = (SimpleGamesList as unknown as jest.Mock).mock.calls.at(
      -1
    );

    expect(lastCall?.[0]).toEqual(
      expect.objectContaining({
        showMoreUrl: '',
        serviceUrl: 'https://actual-2',
        gameBackTo: '/promo',
        onShowAllGames: mockOnShowAllGames,
        isLoading: true
      })
    );
  });

  it('should fallback feedCategory to empty string when resolved category is falsy', () => {
    mockUsePromotionGamesResolvedCategory.mockReturnValue('');

    render(<PromotionGamesSection {...defaultProps} />);

    expect(usePromotionGames).toHaveBeenCalledWith(
      expect.objectContaining({
        feedCategory: ''
      })
    );
  });
});
