import {
  INormalizedGame,
  IProviderJackpotCmsConfig
} from '@namespace/games/src/types';

export type ICustomCategory = {
  id?: string;
  title?: string;
  logo?: string;
  logoActive?: string;
  type: string;
  categoryGames: INormalizedGame[];
  isCategoryLoading?: boolean;
  isViewAllEnabled?: boolean;
  maxGamesAmount?: number;
  total?: number;
  isWithLiveRtpInfo?: boolean;
};

export interface IPreparedProviderJackpot extends IProviderJackpotCmsConfig {
  type: string;
  id: string;
}

export type ProviderJackpotContainer = {
  id: number;
  type: string;
  sections: IPreparedProviderJackpot[];
  direction: string;
  gap: string;
};
