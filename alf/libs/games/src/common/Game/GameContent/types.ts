import { ReactElement } from 'react';
import {
  CasinoTypeUnion,
  ControlsType,
  INormalizedGame,
  OnGameClick
} from '../../../types';
import { AdditionalLogActionAttributesType } from '../../types';

export interface IGameContentProps {
  game: INormalizedGame;
  controls: ControlsType;
  className?: string;
  isDesktop?: boolean;
  showGameContent?: boolean;
  dataGTM?: string;
  infoBtnLink?: string;
  casinoType?: CasinoTypeUnion;
  onGameClick: OnGameClick;
  gameIndex: string | number;
  isWideGame?: boolean;
  isGameWagerExcluded?: boolean;
  isWagerInfoShow?: boolean;
  sectionName?: string;
  categoryName?: string;
  classNames?: {
    wideGameInfoDesktopWrapper?: string;
    controlsDesktopWrapper?: string;
    wideWagerDesktopWrapper?: string;
  };
  additionalLogActionAttributes?: AdditionalLogActionAttributesType;
  isGameCardMinimised?: boolean;
  areGamesControlsHidden?: boolean;
}

export interface IWagerInfoProps {
  className?: string;
  isGameWagerExcluded?: boolean;
  isGameCardMinimised?: boolean;
}

export interface IWideGameInfoProps {
  game: INormalizedGame;
  className?: string;
  isGameCardMinimised?: boolean;
  WagerInfo: ReactElement;
}
