import { INormalizedGame } from '../../../types';

export interface ISearchItemGameAvatarProps {
  game: INormalizedGame;
}

export interface ICasinoSearchMobileProps {
  onSearch: (res: unknown) => void;
  lobbyPageUrl: string;
}
