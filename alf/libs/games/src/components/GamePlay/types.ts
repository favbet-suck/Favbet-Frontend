import { CasinoTypeUnion } from '../../types';

export type GamePlayConfigType = {
  casinoType: CasinoTypeUnion;
  showBackgroundImage?: boolean;
  showBackgroundColor?: boolean;
  showDescriptionTranslation?: boolean;
  showDescriptionSnippet?: boolean;
  tournamentsURL?: string;
  promotionsURL?: string;
  showInhouseJackpot?: boolean;
  seoGamesFeed?: string;
};
