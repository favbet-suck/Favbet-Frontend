import React from 'react';
import { render, screen } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn, useUserStore } from '@namespace/user/src/store';
import { TournamentTakePartButton } from '../../common/TournamentTakePartButton';
import { TOURNAMENT_LEADERBOARD_TOP_PLAYERS_LIMIT } from '../../constants';
import { useSubscribeToTournamentLeaderboard } from '../../hooks';
import {
  useGetTournamentServiceTournamentInfo,
  usePromotionsStore
} from '../../store';
import type { PromotionType } from '../../store/types';
import { useTournamentsLeaderboardsStore } from '../../tournamentsLeaderboardsStore';
import { TournamentLeaderboard } from './index';

const mockUseUserStore = useUserStore as unknown as jest.Mock;
const mockUseIsLoggedIn = useIsLoggedIn as unknown as jest.Mock;
const mockUseI18n = useI18n as unknown as jest.Mock;
const mockUseGetTournamentServiceTournamentInfo =
  useGetTournamentServiceTournamentInfo as unknown as jest.Mock;
const mockUseSubscribeToTournamentLeaderboard =
  useSubscribeToTournamentLeaderboard as unknown as jest.Mock;

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    'data-role': dataRole
  }: {
    children?: React.ReactNode;
    'data-role'?: string;
  }) => (
    <div data-testid={dataRole ?? 'box'} data-role={dataRole}>
      {children}
    </div>
  ),
  AText: ({
    children,
    'data-role': dataRole
  }: {
    children?: React.ReactNode;
    'data-role'?: string;
  }) => <span data-testid={dataRole ?? 'text'}>{children}</span>
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => {
  const actual = jest.requireActual('@namespace/user/src/store');

  return {
    ...actual,
    useIsLoggedIn: jest.fn(),
    useUserStore: jest.fn()
  };
});

jest.mock('../../tournamentsLeaderboardsStore', () => {
  const actual = jest.requireActual('../../tournamentsLeaderboardsStore');

  return {
    ...actual,
    useTournamentsLeaderboardsStore: actual.useTournamentsLeaderboardsStore
  };
});

jest.mock('../../store', () => {
  const actual = jest.requireActual('../../store');

  return {
    ...actual,
    useGetTournamentServiceTournamentInfo: jest.fn(),
    usePromotionsStore: actual.usePromotionsStore
  };
});

jest.mock('../../hooks', () => ({
  useSubscribeToTournamentLeaderboard: jest.fn()
}));

jest.mock('../../common/TournamentTakePartButton', () => ({
  TournamentTakePartButton: jest.fn(
    ({
      tournamentId,
      promoId
    }: {
      tournamentId: number;
      promoId: string;
      loginRedirectTo?: string;
      className?: string;
      isUpdateLeaderboard?: boolean;
      size?: string;
    }) => (
      <div
        data-testid="take-part-btn"
        data-tournament-id={String(tournamentId)}
        data-promo-id={promoId}
      />
    )
  )
}));

jest.mock('./LeaderboardGridRow', () => ({
  LeaderboardGridRow: ({
    userId,
    place,
    isUserPlace
  }: {
    userId?: string | number;
    place?: string | number;
    isUserPlace?: boolean;
  }) => (
    <div
      data-testid="leaderboard-row"
      data-user-id={userId !== undefined ? String(userId) : ''}
      data-place={place !== undefined ? String(place) : ''}
      data-is-user-place={String(Boolean(isUserPlace))}
    />
  )
}));

jest.mock('./utils/getLeaderboardPlaceToPrizeMap', () => ({
  getLeaderboardPlaceToPrizeMap: () => ({
    1: 'prize-1',
    2: 'prize-2'
  })
}));

const makePromo = (overrides?: Partial<PromotionType>): PromotionType =>
  ({
    _id: '1',
    promoId: 'promo-1',
    type: 'tournaments',
    enabled: true,
    showTakePart: true,
    tags: [],
    showTimerInsteadPeriod: false,
    showLeaderboardAtLobby: false,
    showFrom: '2025-01-01',
    showTo: '2025-12-31',
    titleTranslationKey: 't.title',
    desktop: {
      defaultImageLink: '',
      defaultImageLinkDark: '',
      imagesPerLanguage: []
    },
    tablet: {
      defaultImageLink: '',
      defaultImageLinkDark: '',
      imagesPerLanguage: []
    },
    mobile: {
      defaultImageLink: '',
      defaultImageLinkDark: '',
      imagesPerLanguage: []
    },
    defaultDescriptionTranslationKey: 'd.key',
    defaultDescriptionSnippetId: 'd.snip',
    settingsPerCurrency: [],
    periodStart: '2025-01-01',
    periodEnd: '2099-01-01',
    repeatEvery: 1,
    period: 'day',
    system: 'sys',
    daysOfWeek: [],
    showDateWhenActive: false,
    bonusTemplateId: 'b',
    frequency: 'f',
    limitPerPlayer: null,
    repetitionsTotal: '1',
    tournamentId: '10',
    leaderboardPrizes: [],
    ...(overrides ?? {})
  }) as PromotionType;

describe('TournamentLeaderboard', () => {
  const onLeaderboardVisibleChange = jest.fn();

  const i18nState = { t: (k: string) => k };

  const userIdState = { id: 'u-1' };

  const promoStoreLoadedState = { isTournamentsLoaded: true };

  const tournamentInfoNotParticipantState = { user: { participant: false } };

  const leaderboardsEmptyState = { tournamentsLeaderboards: {} };

  const leaderboardsWithRowsState = {
    tournamentsLeaderboards: {
      10: {
        leaderboard: [
          { place: 1, points: 100, userId: 'u-2' },
          { place: 2, points: 50, userId: 'u-1' }
        ],
        qualified: true
      }
    }
  };

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseI18n.mockReturnValue(i18nState);

    mockUseUserStore.mockImplementation((key: string) =>
      key === 'id' ? userIdState.id : null
    );

    mockUseIsLoggedIn.mockReturnValue(false);

    usePromotionsStore.setState(
      promoStoreLoadedState as unknown as Parameters<
        typeof usePromotionsStore.setState
      >[0]
    );

    mockUseGetTournamentServiceTournamentInfo.mockReturnValue(
      tournamentInfoNotParticipantState
    );

    useTournamentsLeaderboardsStore.setState(
      leaderboardsEmptyState as unknown as Parameters<
        typeof useTournamentsLeaderboardsStore.setState
      >[0]
    );

    mockUseSubscribeToTournamentLeaderboard.mockImplementation(() => undefined);
  });

  it('should render null when leaderboard is empty and qualification not shown', () => {
    const { container } = render(
      <TournamentLeaderboard
        promo={makePromo()}
        promoLink="/promo"
        onLeaderboardVisibleChange={onLeaderboardVisibleChange}
      />
    );

    expect(container.firstChild).toBeNull();
    expect(onLeaderboardVisibleChange).toHaveBeenCalledWith(false);
  });

  it('should render leaderboard wrapper and title when leaderboard has rows', () => {
    useTournamentsLeaderboardsStore.setState(
      leaderboardsWithRowsState as unknown as Parameters<
        typeof useTournamentsLeaderboardsStore.setState
      >[0]
    );

    render(
      <TournamentLeaderboard
        promo={makePromo()}
        promoLink="/promo"
        onLeaderboardVisibleChange={onLeaderboardVisibleChange}
      />
    );

    expect(screen.getByTestId('leaderboard-wrapper')).toBeInTheDocument();
    expect(screen.getByTestId('leaderboard-title')).toHaveTextContent(
      'web.tournaments.leaderboard.title'
    );

    expect(screen.getAllByTestId('leaderboard-row')).toHaveLength(2);
    expect(onLeaderboardVisibleChange).toHaveBeenCalledWith(true);
  });

  it('should call subscribe hook with tournamentId and isTournamentFinished', () => {
    render(
      <TournamentLeaderboard
        promo={makePromo({ tournamentId: '10', periodEnd: '2099-01-01' })}
        promoLink="/promo"
        onLeaderboardVisibleChange={onLeaderboardVisibleChange}
      />
    );

    expect(mockUseSubscribeToTournamentLeaderboard).toHaveBeenCalledWith({
      tournamentId: 10,
      isTournamentFinished: false
    });
  });

  it('should render take part button when showTakePart=true, not finished, user not logged in', () => {
    useTournamentsLeaderboardsStore.setState({
      tournamentsLeaderboards: {
        10: {
          leaderboard: [{ place: 1, points: 100, userId: 'u-2' }],
          qualified: true
        }
      }
    } as unknown as Parameters<
      typeof useTournamentsLeaderboardsStore.setState
    >[0]);

    mockUseIsLoggedIn.mockReturnValue(false);

    render(
      <TournamentLeaderboard
        promo={makePromo({ showTakePart: true, periodEnd: '2099-01-01' })}
        promoLink="/promo-link"
        onLeaderboardVisibleChange={onLeaderboardVisibleChange}
      />
    );

    expect(
      screen.getByTestId('leaderboard-tournament-take-button-wrapper')
    ).toBeInTheDocument();

    const lastCall = (
      TournamentTakePartButton as unknown as jest.Mock
    ).mock.calls.at(-1);

    expect(lastCall?.[0]).toEqual(
      expect.objectContaining({
        tournamentId: 10,
        promoId: 'promo-1',
        loginRedirectTo: '/promo-link',
        isUpdateLeaderboard: true,
        size: 'xl'
      })
    );
  });

  it('should render separator when index reaches TOP_PLAYERS_LIMIT', () => {
    const rows = Array.from({
      length: TOURNAMENT_LEADERBOARD_TOP_PLAYERS_LIMIT + 1
    }).map((_, i) => ({
      place: i + 1,
      points: (i + 1) * 10,
      userId: `u-${i + 1}`
    }));

    useTournamentsLeaderboardsStore.setState({
      tournamentsLeaderboards: {
        10: {
          leaderboard: rows,
          qualified: true
        }
      }
    } as unknown as Parameters<
      typeof useTournamentsLeaderboardsStore.setState
    >[0]);

    render(
      <TournamentLeaderboard
        promo={makePromo()}
        promoLink="/promo"
        onLeaderboardVisibleChange={onLeaderboardVisibleChange}
      />
    );

    expect(screen.getByTestId('leaderboard-separator')).toBeInTheDocument();
  });
});
