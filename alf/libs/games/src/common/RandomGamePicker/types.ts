import { CasinoTypeUnion } from '../../types';

export type RandomGamePickerCallbackArgs = {
  spinClickedCounter: number;
};

export interface RandomGamePickerProps {
  onClose: (args: RandomGamePickerCallbackArgs) => void;
  onPlay: (args: RandomGamePickerCallbackArgs) => void;
  casinoType: CasinoTypeUnion;
}
