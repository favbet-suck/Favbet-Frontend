export interface IGamePlex {
  id: string;
  launchId: number;
  name: string;
  supportDemo: boolean;
  tags: string[];
  gameTypes: string[];
  instaType: string;
  rtp: string;
  image: string;
  pageImage: string;
  instaImage: string;
  smarticoGameImage: string;
  description: string;
  snippetId: string;
  maxMultiplier?: string;
  jackpotCode?: string;
  animatedGameImage?: string;
  gameLargeImage?: string;
  animatedInstaGameImage?: string;
  gamePageBgImage?: string;
  gamePageBgColor?: string;
}

export interface IGamePlexCategory extends IGamePlex {
  providerId: string;
  providerName: string;
}
