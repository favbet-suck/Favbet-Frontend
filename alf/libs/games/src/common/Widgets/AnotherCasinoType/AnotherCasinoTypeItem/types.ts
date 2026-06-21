import { IGamesCategory } from '../../../../types';

export interface IAnotherCasinoTypeItemProps {
  category: IGamesCategory;
  colorList: Record<string, string>;
  onClick: () => void;
}
