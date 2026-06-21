import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Button } from '@alf/uikit';
import { logAction } from '@namespace/analytics';
import { useUserStore } from '@namespace/user/src/store';
import { joinTournament } from '../../api';
import { promotionsActions } from '../../store';
import { tournamentsLeaderboardsActions } from '../../tournamentsLeaderboardsStore';
import { TournamentTakePartButton } from './index';

type JoinTournamentResponse =
  | { status: 'success' }
  | { status: 'error'; errorCode: string };

const mockPush = jest.fn();
const mockErrorNotification = jest.fn();
const mockLogAmplitude = jest.fn();

jest.mock('@namespace/user/src/store', () => {
  const actual = jest.requireActual<typeof import('@namespace/user/src/store')>(
    '@namespace/user/src/store'
  );

  return {
    ...actual,
    useIsLoggedIn: () =>
      Boolean(actual.useUserStore((s: unknown) => (s as { id?: unknown }).id))
  };
});

jest.mock('@alf/uikit', () => ({
  Button: jest.fn(
    ({
      children,
      onClick,
      disabled
    }: {
      children: React.ReactNode;
      onClick?: React.MouseEventHandler<HTMLButtonElement>;
      disabled?: boolean;
    }) => (
      <button
        onClick={onClick}
        disabled={disabled}
        data-testid="take-part-button"
      >
        {children}
      </button>
    )
  )
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({
    push: mockPush
  }),
  useDynamicAuthRouterReplacer: () => (path: string) => path
}));

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirectUrl='
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    login: '/login',
    promotions: '/promotions'
  })
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: () => ({
    errorNotification: mockErrorNotification
  })
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    PROMOS_TOURNAMENT_TAKE_PART: 'PROMOS_TOURNAMENT_TAKE_PART',
    TOUR_NAMENT_CLICK: 'TOURNAMENT_CLICK',
    TOURNAMENT_CLICK: 'TOURNAMENT_CLICK'
  },
  useLogAmplitude: () => mockLogAmplitude,
  logAction: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  getCountryIdFromCookie: () => 'UA',
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('../../api', () => ({
  joinTournament: jest.fn()
}));

jest.mock('../../constants', () => {
  const actual = jest.requireActual('../../constants');
  return {
    ...actual,
    DEFAULT_ACTIVE_TAG: 'all'
  };
});

jest.mock('../../tournamentsLeaderboardsStore', () => ({
  tournamentsLeaderboardsActions: {
    GET_LEADERBOARD_INFO: jest.fn()
  }
}));

describe('TournamentTakePartButton', () => {
  const mockOnClick = jest.fn();
  const mockOnSuccess = jest.fn();

  type Props = React.ComponentProps<typeof TournamentTakePartButton>;

  const defaultProps: Props = {
    loginRedirectTo: '',
    tournamentId: 123,
    promoId: 'promo-1',
    onClick: mockOnClick,
    onSuccess: mockOnSuccess,
    isUpdateLeaderboard: false
  };

  const renderComponent = (props?: Partial<Props>) =>
    render(<TournamentTakePartButton {...defaultProps} {...props} />);

  const mockUserGuest = {
    id: undefined
  };

  const mockUserLoggedIn = {
    id: 123
  };

  beforeEach(() => {
    jest.clearAllMocks();

    useUserStore.setState(mockUserGuest);

    jest
      .spyOn(promotionsActions, 'FETCH_TOURNAMENTS_SERVICE_INFO')
      .mockResolvedValue(undefined);

    (
      tournamentsLeaderboardsActions.GET_LEADERBOARD_INFO as jest.Mock
    ).mockResolvedValue(undefined);
  });

  it('should render button with correct text', () => {
    useUserStore.setState(mockUserLoggedIn);

    renderComponent();

    expect(screen.getByTestId('take-part-button')).toHaveTextContent(
      'web.tournaments.lobby.takepart'
    );
  });

  it('should redirect to login if user is not logged in', () => {
    useUserStore.setState(mockUserGuest);

    renderComponent();

    fireEvent.click(screen.getByTestId('take-part-button'));

    expect(mockPush).toHaveBeenCalledWith(expect.stringContaining('/login?'));
    expect(mockPush).toHaveBeenCalledWith(
      expect.stringContaining('redirectUrl=')
    );
    expect(mockPush).toHaveBeenCalledWith(
      expect.stringContaining('/promotions/tournaments/all')
    );
  });

  it('should call joinTournament and handle success flow without leaderboard update', async () => {
    useUserStore.setState(mockUserLoggedIn);

    (joinTournament as jest.Mock).mockResolvedValue({
      status: 'success'
    } satisfies JoinTournamentResponse);

    renderComponent();

    fireEvent.click(screen.getByTestId('take-part-button'));

    await waitFor(() => {
      expect(joinTournament).toHaveBeenCalledWith(123);
    });

    expect(mockOnClick).toHaveBeenCalled();
    expect(
      promotionsActions.FETCH_TOURNAMENTS_SERVICE_INFO
    ).toHaveBeenCalledWith([123]);
    expect(
      tournamentsLeaderboardsActions.GET_LEADERBOARD_INFO
    ).not.toHaveBeenCalled();
    expect(mockOnSuccess).toHaveBeenCalled();
  });

  it('should update leaderboard when isUpdateLeaderboard is true', async () => {
    useUserStore.setState(mockUserLoggedIn);

    (joinTournament as jest.Mock).mockResolvedValue({
      status: 'success'
    } satisfies JoinTournamentResponse);

    renderComponent({ isUpdateLeaderboard: true });

    fireEvent.click(screen.getByTestId('take-part-button'));

    await waitFor(() => {
      expect(
        tournamentsLeaderboardsActions.GET_LEADERBOARD_INFO
      ).toHaveBeenCalledWith(123);
    });

    expect(
      promotionsActions.FETCH_TOURNAMENTS_SERVICE_INFO
    ).toHaveBeenCalledWith([123]);
    expect(mockOnSuccess).toHaveBeenCalled();
  });

  it('should show error notification on api error response', async () => {
    useUserStore.setState(mockUserLoggedIn);

    (joinTournament as jest.Mock).mockResolvedValue({
      status: 'error',
      errorCode: 'ERROR'
    } satisfies JoinTournamentResponse);

    renderComponent();

    fireEvent.click(screen.getByTestId('take-part-button'));

    await waitFor(() => {
      expect(mockErrorNotification).toHaveBeenCalledWith(
        'web.tournaments.error.default'
      );
    });
  });

  it('should set processing state while request is in progress', async () => {
    useUserStore.setState(mockUserLoggedIn);

    let resolvePromise!: (value: JoinTournamentResponse) => void;

    (joinTournament as jest.Mock).mockReturnValue(
      new Promise<JoinTournamentResponse>((resolve) => {
        resolvePromise = resolve;
      })
    );

    renderComponent();

    fireEvent.click(screen.getByTestId('take-part-button'));

    await waitFor(() => {
      const lastCall = (Button as unknown as jest.Mock).mock.calls.at(-1);
      expect(lastCall?.[0]).toEqual(
        expect.objectContaining({ processing: true })
      );
    });

    resolvePromise({ status: 'success' });
  });

  it('should call logAction with expected params on click when logged in', async () => {
    useUserStore.setState(mockUserLoggedIn);

    (joinTournament as jest.Mock).mockResolvedValue({
      status: 'success'
    } satisfies JoinTournamentResponse);

    renderComponent();

    fireEvent.click(screen.getByTestId('take-part-button'));

    await waitFor(() => {
      expect(logAction).toHaveBeenCalledWith(
        'TOURNAMENT_CLICK',
        expect.objectContaining({
          location: 'UA',
          tournamentId: 'promo-1'
        })
      );
    });
  });

  it('should send amplitude event with expected attributes', async () => {
    useUserStore.setState(mockUserLoggedIn);

    (joinTournament as jest.Mock).mockResolvedValue({
      status: 'success'
    } satisfies JoinTournamentResponse);

    renderComponent({ activeTag: 'tag-1', sectionName: 'tournaments' });

    fireEvent.click(screen.getByTestId('take-part-button'));

    await waitFor(() => {
      expect(mockLogAmplitude).toHaveBeenCalled();
    });

    expect(mockLogAmplitude).toHaveBeenCalledWith(
      expect.objectContaining({
        actionName: 'PROMOS_TOURNAMENT_TAKE_PART',
        attributes: expect.objectContaining({
          tournament_id: 123,
          tournament_name: 'promo-1',
          section_name: 'tournaments',
          category_name: 'tag-1'
        })
      })
    );
  });
});
