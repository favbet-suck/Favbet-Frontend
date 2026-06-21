export type Leaderboard = {
  place: number;
  points: number;
  userId: number;
};

export type QualificationProgress = {
  bets: number | null;
  potentialPoints: number | null;
  qualificationBets: number | null;
};

export type LeaderBoardData = {
  leaderboard: Leaderboard[];
  participant: boolean;
  qualificationProgress: QualificationProgress;
  qualified: boolean;
  tournamentId?: number;
  userId?: number;
};

export type TournamentsLeaderboardsState = {
  tournamentsLeaderboards: {
    [tournamentId: string]: LeaderBoardData;
  };
};

export type ActionsCreatorParams = {
  setState: (
    callback:
      | ((
          state: TournamentsLeaderboardsState
        ) => Partial<TournamentsLeaderboardsState>)
      | Partial<TournamentsLeaderboardsState>
  ) => void;
};
