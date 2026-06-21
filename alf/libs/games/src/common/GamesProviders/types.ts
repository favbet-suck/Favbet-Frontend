import { CasinoTypeUnion } from '../../types';

export interface IGamesProvidersProps {
  providersIds: string[];
  selectedProvider?: string;
  casinoType: CasinoTypeUnion;
  onToggle: () => void;
  showProvidersTags?: boolean;
  title?: string;
  titleColor?: string;
  feedName: string;
}
