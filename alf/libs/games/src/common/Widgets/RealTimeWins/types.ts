import type React from 'react';
import type { CurrencyCodesType } from '@namespace/helpers';
import type {
  CasinoTypeUnion,
  GameModeUnion,
  GameUrlType,
  INormalizedGame
} from '../../../types';
import { WinConfig } from './utils/generateFakeWin';

export type RealTimeWinBase = {
  internalGameId: number | string | null;
  providerId: number | string | null;
  userId: string;
  amount: number;
  currency: CurrencyCodesType;
  multiplier?: number;
  previousBetAmount?: number;
};

export type RealTimeWinItem = RealTimeWinBase & {
  key: string;
};

export type RealTimeWinsClassNames = {
  carouselContainer?: string;
  realTimeWinsTitleWrapper?: string;
  realTimeWinsHeaderTitleWrapper?: string;
};

export type RealTimeWinsListProps = {
  gameList?: string;
  casinoType: CasinoTypeUnion;
  headerTitle?: string;
  delay?: number;
  skeletonComponent?: React.FC | null;
  wrapperComponent?: React.FC<React.PropsWithChildren> | null;
  headerComponent?: React.FC<{
    title?: string;
    classNames?: {
      headerTitleWrapperClassName?: string;
      realTimeWinsTitleWrapper?: string;
    };
    logo?: string;
  }>;
  sliderStartBadge?: React.FC | null;
  itemComponent?: React.FC<
    {
      userId: string;
      amount: number;
      currency: CurrencyCodesType;
      rotationInterval: number;
      game: INormalizedGame | undefined;
      casinoType: CasinoTypeUnion;
      getGameURL: (args: {
        gameCode: string;
        gameProvider: string;
        playMode: GameModeUnion;
        serviceURL: string;
        type: GameUrlType;
      }) => string;
      navigateToGameLaunch: (url: string) => void;
    } & React.ComponentProps<'div'>
  > | null;
  classNames?: RealTimeWinsClassNames;
  fakeWinsConfig?: WinConfig;
  minAmountFilterConfig?: { amount?: number };
  isPauseOnHover?: boolean;
  sliderItemsLength?: number;
  showWithErrorCondition?: boolean;
  logo?: string;
};
