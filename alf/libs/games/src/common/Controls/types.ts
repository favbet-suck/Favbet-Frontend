import {
  CasinoTypeUnion,
  ControlModeType,
  INormalizedGame,
  OnGameClick
} from '../../types';
import { AdditionalLogActionAttributesType } from '../types';

interface IClassNames {
  wrapper?: string;
  control?: string;
  active?: string;
}

export interface IControlsProps {
  serviceName?: string;
  serviceURL?: string;
  game: INormalizedGame;
  className?: string;
  classNames?: IClassNames;
  isDemoActive?: boolean;
  isRealActive?: boolean;
  onUnAuthorizedPlay?: () => void;
  onCancelUnAuthorizedPlay?: () => void;
  setIsDisplayUnavailableScreen?: (value: boolean) => void;
  controlsMode?: ControlModeType;
  onGameClick?: OnGameClick;
  gameIndex?: string | number;
  casinoType?: CasinoTypeUnion;
  backTo?: string;
  isMobileAppRedirect?: boolean;
  isNativeApp?: boolean;
  sectionName?: string;
  categoryName?: string;
  isGamesInfoPage?: boolean;
  additionalLogActionAttributes?: AdditionalLogActionAttributesType;
  isRealDisabled?: boolean;
  isDemoDisabled?: boolean;
}

export interface IAnalyticGameAttributesType {
  game_name: string;
  game_id: number;
  provider_id: number;
  provider_name: string;
  game_mode: string;
  recently_played: 'yes' | 'no';
  category_name?: string;
}
