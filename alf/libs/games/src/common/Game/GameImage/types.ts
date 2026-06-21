import { INormalizedGame } from '../../../types';

export interface IGameImageProps {
  game: INormalizedGame;
  onImageLoad?: (isLoaded: boolean) => void;
  isWideGame?: boolean;
  className?: string;
  showAnimation?: boolean;
  turnOffJackpotTickers?: boolean;
  dontShowGameNameOnPlaceholder?: boolean;
  isGameCardMinimised?: boolean;
  visibleByDefault?: boolean;
}
