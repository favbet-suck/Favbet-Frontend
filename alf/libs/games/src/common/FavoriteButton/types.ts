import {
  ATextSizeProps,
  ButtonActionTypes,
  ButtonIndents,
  ButtonSize
} from '@alf/uikit';
import { IconSize, IconsMap } from '@namespace/icons2';
import { CasinoTypeUnion, INormalizedGame } from '../../types';

export type FavoriteButtonProps = {
  game: INormalizedGame;
  label?: string;
  redirectToPlay?: boolean;
  redirectToPreview?: boolean;
  labelClassName?: string;
  className?: string;
  serviceURL: string;
  casinoType?: CasinoTypeUnion;
  iconSize?: IconSize;
  colorInactive?: string;
  colorActive?: string;
  sectionName?: string;
  categoryName?: string;
  buttonIntent?: ButtonIndents;
  buttonSize?: ButtonSize;
  labelColor?: string;
  buttonActionType?: ButtonActionTypes;
  labelSize?: ATextSizeProps;
  onClick?: (isFavorite: boolean) => void;
  favoriteIconName?: keyof IconsMap;
};

export type AnalyticFavoriteGameAttributes = {
  game_name: string;
  provider_name: string;
  category_name?: string;
};
