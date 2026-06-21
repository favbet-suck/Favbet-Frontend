import { IGamesConfig, IGameWithPlaceholder } from '../../types';

export interface IGameSectionTitleProps {
  title: string;
  tooltipTitle: string;
}

export interface ICasinoLiveRtpSectionProps {
  config: IGamesConfig;
  categoryName: string;
  title?: string;
  gamesSections: { sectionId: string; games: IGameWithPlaceholder[] }[];
  excludedBonusGamesList?: number[] | null;
  feedName: string;
}
