import { ReactNode } from 'react';
import { ProviderJackpotData } from '../../types';

export type JackpotBannerWithLevelsProps = {
  jackpots: React.ReactNode;
  logo: string;
};

export type JackpotBannerOneLevelProps = {
  children: ReactNode;
};

export type JackpotContainerWrapperProps = {
  children: ReactNode;
  jackpotLevelsAmount: number;
};

export type JackpotContainerWrapperWithLogoProps =
  JackpotContainerWrapperProps & {
    logo: string;
  };

export type JackpotSingleLevelBlockProps = {
  value: string;
  currency: string;
  levelIndex: number;
  jackpotIdentifier: string;
};

export type PlaysonJackpotSingleLevelBlockProps = {
  value: string;
  currency: string;
  levelIndex: number;
  jackpotIdentifier: string;
};

export type CasinoProviderJackpotProps = {
  jackpotLevelsData: ProviderJackpotData[];
  jackpotIdentifier: string;
  jackpotLogo: string;
};
