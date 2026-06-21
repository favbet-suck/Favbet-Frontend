import { GameModeUnion, GameUrlType } from '../../types';

export type GetGameURLArgsType = {
  gameCode: string;
  gameProvider: string;
  playMode: GameModeUnion;
  serviceURL: string;
  type: GameUrlType;
  isUnavailableToPlay?: boolean;
  backTo?: string;
  provideQueriesToLoginURL?: Record<string | number | symbol, unknown>;
  launchInfo?: string;
};

export type GetGameURLArgs2Type = {
  isPlayModeInSearch?: boolean;
};

export type GetGameURLType = (
  args: GetGameURLArgsType,
  args2?: GetGameURLArgs2Type
) => string;
